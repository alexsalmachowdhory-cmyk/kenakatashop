// Kena Kata Shop — Supabase REST client (Auth + PostgREST + Storage)
// Uses only the public anon key. All data protection is enforced by
// Row Level Security in supabase_setup.sql.
(function () {
  var CFG = window.APP_CONFIG || {};
  var BASE = (CFG.SUPABASE_URL || "").replace(/\/+$/, "");
  var ANON = CFG.SUPABASE_ANON_KEY || "";
  var SESSION_KEY = "kenakatashop_session_v1";

  function configured() {
    return !!BASE && !!ANON && BASE.indexOf("http") === 0 &&
      BASE.indexOf("YOUR-") === -1 && ANON.indexOf("YOUR-") === -1;
  }

  // v1.15: expires_at is ALWAYS epoch SECONDS (Supabase format).
  // Older builds stored milliseconds; migrate >1e12 values by /1000.
  function normalizeExpiresAt(v) {
    v = Number(v) || 0;
    return v > 1e12 ? Math.floor(v / 1000) : Math.floor(v);
  }
  function loadSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (s) s.expires_at = normalizeExpiresAt(s.expires_at);
      return s;
    } catch (e) { return null; }
  }
  function saveSession(s) {
    try {
      if (s) {
        s.expires_at = normalizeExpiresAt(s.expires_at);
        localStorage.setItem(SESSION_KEY, JSON.stringify(s));
      }
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
    // v1.14: let the app mirror the session to the native call-ring
    // service (login/refresh/logout). Admin app has no such hook.
    try { if (window.__onSessionSaved) window.__onSessionSaved(s); } catch (e) {}
  }
  // Adopt tokens refreshed natively while the app was closed.
  function adoptSession(s) { if (s && s.access_token) saveSession(s); }
  function session() { return loadSession(); }
  function user() { var s = loadSession(); return s ? s.user : null; }
  function token() { var s = loadSession(); return s ? s.access_token : null; }

  function headers(extra) {
    var h = { "apikey": ANON, "Authorization": "Bearer " + (token() || ANON) };
    if (extra) for (var k in extra) h[k] = extra[k];
    return h;
  }

  function errFrom(status, data, fallback) {
    var msg = fallback || ("Server error (" + status + ")");
    if (data) {
      msg = data.msg || data.message || data.error_description || data.error || msg;
      if (data.hint) msg += " — " + data.hint;
    }
    var e = new Error(msg);
    e.status = status;
    e.data = data;
    return e;
  }

  function parseBody(res) {
    return res.text().then(function (t) {
      if (!t) return null;
      try { return JSON.parse(t); } catch (e) { return t; }
    });
  }

  // Low-level fetch with one automatic token-refresh retry on 401.
  function req(url, opts, retried) {
    opts = opts || {};
    opts.headers = headers(opts.headers);
    return fetch(url, opts).then(function (res) {
      return parseBody(res).then(function (data) {
        if (res.ok) return data;
        if (res.status === 401 && !retried && loadSession()) {
          return refresh().then(function () { return req(url, opts, true); });
        }
        throw errFrom(res.status, data);
      });
    });
  }

  function storeAuthResponse(data) {
    if (data && data.access_token) {
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: data.expires_at ? normalizeExpiresAt(data.expires_at)
          : Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
        user: data.user || null
      });
    }
    return data;
  }

  var refreshPromise = null;
  function refresh() {
    if (refreshPromise) return refreshPromise;
    var s = loadSession();
    if (!s || !s.refresh_token) {
      var e0 = new Error("No session"); e0.authInvalid = true;
      return Promise.reject(e0);
    }
    refreshPromise = fetch(BASE + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { "apikey": ANON, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    }).then(function (res) {
      return parseBody(res).then(function (data) {
        if (!res.ok) {
          var e = errFrom(res.status, data, "Session expired");
          // Only a rejected refresh token (400/401) means truly logged
          // out. 5xx/429/network must NEVER wipe a saved login (v1.15).
          if (res.status === 400 || res.status === 401) {
            e.authInvalid = true; saveSession(null);
          }
          throw e;
        }
        return storeAuthResponse(data);
      });
    }).then(function (v) { refreshPromise = null; return v; },
            function (e) { refreshPromise = null; throw e; });
    return refreshPromise;
  }
  // Refresh first when the access token is expired / near expiry, so
  // boot never fires loadMe with a dead token and dumps to login.
  function ensureFreshSession() {
    var s = loadSession();
    if (!s || !s.access_token) {
      var e = new Error("No session"); e.authInvalid = true;
      return Promise.reject(e);
    }
    var nowSec = Math.floor(Date.now() / 1000);
    if ((s.expires_at || 0) - nowSec > 120) return Promise.resolve(s);
    if (!s.refresh_token) {
      var e2 = new Error("Session expired"); e2.authInvalid = true;
      saveSession(null);
      return Promise.reject(e2);
    }
    return refresh().then(function () { return loadSession(); });
  }

  function signUp(email, password, meta) {
    // meta: {name, username, phone, date_of_birth, gender} (object).
    // Legacy string form signUp(email, pass, name, username) still works.
    var data;
    if (meta && typeof meta === "object") data = meta;
    else data = { name: meta || "", username: arguments[3] || "" };
    return fetch(BASE + "/auth/v1/signup", {
      method: "POST",
      headers: { "apikey": ANON, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password, data: data })
    }).then(function (res) {
      return parseBody(res).then(function (data) {
        if (!res.ok) throw errFrom(res.status, data, "Registration failed");
        return storeAuthResponse(data);
      });
    });
  }

  function signIn(email, password) {
    return fetch(BASE + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { "apikey": ANON, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password })
    }).then(function (res) {
      return parseBody(res).then(function (data) {
        if (!res.ok) throw errFrom(res.status, data, "Login failed");
        return storeAuthResponse(data);
      });
    });
  }



  // Security page: change password / change-or-add Gmail. Both go
  // through PUT /auth/v1/user with the current session; email change
  // sends a confirmation to the new address (Supabase-side).
  function changePassword(newPassword) {
    return req(BASE + "/auth/v1/user", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: newPassword })
    });
  }

  function changeEmail(newEmail) {
    return req(BASE + "/auth/v1/user", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: newEmail })
    }).then(function (updated) {
      var s = loadSession();
      if (s && updated) { s.user = updated; saveSession(s); }
      return updated;
    });
  }

  function logoutAll() {
    var t = token();
    saveSession(null);
    if (!t || !configured()) return Promise.resolve();
    return fetch(BASE + "/auth/v1/logout?scope=global", {
      method: "POST", headers: { "apikey": ANON, "Authorization": "Bearer " + t }
    }).catch(function () {}).then(function () {});
  }

  function signOut() {
    var t = token();
    saveSession(null);
    if (!t || !configured()) return Promise.resolve();
    return fetch(BASE + "/auth/v1/logout", {
      method: "POST", headers: { "apikey": ANON, "Authorization": "Bearer " + t }
    }).catch(function () {}).then(function () {});
  }

  function fetchUser() {
    return req(BASE + "/auth/v1/user", { method: "GET" }).then(function (u) {
      var s = loadSession();
      if (s) { s.user = u; saveSession(s); }
      return u;
    });
  }

  // Update auth user_metadata (e.g. profile picture). Existing metadata
  // is merged in so name/phone are never wiped. No schema change needed;
  // the value follows the account to any device after login.
  function updateUserMetadata(patch) {
    var u = user() || {};
    var merged = {};
    var meta = u.user_metadata || {};
    for (var k in meta) merged[k] = meta[k];
    for (var p in patch) merged[p] = patch[p];
    return req(BASE + "/auth/v1/user", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: merged })
    }).then(function (updated) {
      var s = loadSession();
      if (s && updated) { s.user = updated; saveSession(s); }
      return updated;
    });
  }

  // ---- PostgREST ----
  function rest(table, opts) {
    opts = opts || {};
    var url = BASE + "/rest/v1/" + table + (opts.query ? "?" + opts.query : "");
    var init = { method: opts.method || "GET", headers: {} };
    if (opts.body !== undefined) {
      init.headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(opts.body);
    }
    if (opts.prefer) init.headers["Prefer"] = opts.prefer;
    return req(url, init);
  }
  function select(table, query) { return rest(table, { query: query || "select=*" }); }
  function insert(table, row) {
    // v1.16 privacy: profiles RETURNING * breaks after column lockdown
    return rest(table, { method: "POST", query: table === "profiles" ? "select=id" : undefined,
      body: row, prefer: "return=representation" })
      .then(function (rows) { return Array.isArray(rows) ? rows[0] : rows; });
  }
  function update(table, query, patch) {
    if (table === "profiles" && (!query || query.indexOf("select=") < 0))
      query = (query ? query + "&" : "") + "select=id"; // v1.16 privacy lockdown
    return rest(table, { method: "PATCH", query: query, body: patch, prefer: "return=representation" });
  }
  function remove(table, query) {
    if (table === "profiles" && (!query || query.indexOf("select=") < 0))
      query = (query ? query + "&" : "") + "select=id";
    return rest(table, { method: "DELETE", query: query, prefer: "return=representation" });
  }


  // ---- RPC (security-definer functions: gift, withdraw) ----
  function rpc(fn, args) {
    return rest("rpc/" + fn, { method: "POST", body: args || {} });
  }

  // ---- Storage ----
  function encodePath(path) {
    return String(path).split("/").map(encodeURIComponent).join("/");
  }
  function upload(bucket, path, file) {
    return req(BASE + "/storage/v1/object/" + bucket + "/" + encodePath(path), {
      method: "POST",
      headers: {
        "Content-Type": file.type || "application/octet-stream",
        "x-upsert": "true",
        "cache-control": "3600"
      },
      body: file
    }).then(function () { return path; });
  }
  function publicUrl(bucket, path) {
    if (!path) return "";
    if (/^https?:\/\//.test(path)) return path;
    return BASE + "/storage/v1/object/public/" + bucket + "/" + encodePath(path);
  }
  function signedUrl(bucket, path, expiresIn) {
    return req(BASE + "/storage/v1/object/sign/" + bucket + "/" + encodePath(path), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ expiresIn: expiresIn || 3600 })
    }).then(function (data) {
      var rel = data && (data.signedURL || data.signedUrl);
      if (!rel) throw new Error("Download link toiri holo na");
      return rel.indexOf("http") === 0 ? rel : BASE + "/storage/v1" + rel;
    });
  }

  // Download a private file as a Blob via signed URL. Playing voice from a
  // Blob URL avoids signed-URL content-type/range quirks in Android WebView.
  function signedBlob(bucket, path) {
    return signedUrl(bucket, path, 3600).then(function (url) {
      return fetch(url).then(function (res) {
        if (!res.ok) throw new Error("File download failed (" + res.status + ")");
        return res.blob();
      });
    });
  }

  // Server reachability check. Deliberately uses ONLY the anon key (never
  // a possibly-expired session token, which made settings return 401 and
  // trapped logged-in users on the "Cannot reach server" gate), tries
  // more than one endpoint, and allows a long timeout for slow networks.
  function fetchTimeout(url, opts, ms) {
    opts = opts || {};
    if (typeof AbortController === "undefined") return fetch(url, opts);
    var ctl = new AbortController();
    var timer = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, ms || 12000);
    opts.signal = ctl.signal;
    return fetch(url, opts).then(function (res) {
      clearTimeout(timer); return res;
    }, function (e) { clearTimeout(timer); throw e; });
  }
  function anonGet(path) {
    return fetchTimeout(BASE + path, {
      method: "GET",
      headers: { "apikey": ANON, "Authorization": "Bearer " + ANON }
    }, 12000).then(function (res) {
      return parseBody(res).then(function (data) {
        if (!res.ok) throw errFrom(res.status, data);
        return data;
      });
    });
  }
  function pingSettings() {
    return anonGet("/rest/v1/settings?select=key,value&limit=20").then(function (rows) {
      var map = {};
      (rows || []).forEach(function (r) { map[r.key] = r.value; });
      return map;
    });
  }
  function ping() {
    if (!configured()) return Promise.reject(new Error("Server setup pending"));
    return pingSettings().catch(function () {
      // Settings failed: is the server itself alive? Health OK means the
      // app may enter with default settings instead of blocking the user.
      return anonGet("/auth/v1/health").then(function () { return {}; });
    }).catch(function () {
      // Last try after a short pause (flaky first connection on mobile data).
      return new Promise(function (resolve) { setTimeout(resolve, 900); })
        .then(pingSettings);
    });
  }

  window.SB = {
    configured: configured,
    base: function () { return BASE; },
    session: session, user: user, token: token, adoptSession: adoptSession,
    refresh: refresh, ensureFreshSession: ensureFreshSession,
    normalizeExpiresAt: normalizeExpiresAt,
    signUp: signUp, signIn: signIn, signOut: signOut, fetchUser: fetchUser,
    changePassword: changePassword, changeEmail: changeEmail, logoutAll: logoutAll,
    updateUserMetadata: updateUserMetadata,
    rest: rest, rpc: rpc, select: select, insert: insert, update: update, remove: remove,
    upload: upload, publicUrl: publicUrl, signedUrl: signedUrl, signedBlob: signedBlob,
    ping: ping
  };
})();
