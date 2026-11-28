// Substitui o ambiente original (window.claude): salva no navegador e usa a IA do app.
(function () {
  var KEY = "lumen:";
  function read(p) { try { return JSON.parse(localStorage.getItem(KEY + p) || "null"); } catch (e) { return null; } }
  function snap(id, d) { return { id: id, exists: d != null, data: function () { return d; } }; }
  var listeners = {};
  function col(path) {
    return {
      doc: function (id) {
        var p = path + "/" + id;
        return {
          get: function () { return Promise.resolve(snap(id, read(p))); },
          set: function (v) {
            try { localStorage.setItem(KEY + p, JSON.stringify(v)); } catch (e) { return Promise.reject(e); }
            (listeners[path] || []).forEach(function (f) { f(); });
            return Promise.resolve();
          },
        };
      },
      onSnapshot: function (cb) {
        function fire() {
          var docs = [];
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && k.indexOf(KEY + path + "/") === 0) {
              var id = k.slice((KEY + path + "/").length);
              if (id.indexOf("/") < 0) docs.push(snap(id, read(path + "/" + id)));
            }
          }
          cb({ docs: docs });
        }
        (listeners[path] = listeners[path] || []).push(fire);
        setTimeout(fire, 0);
        return function () {};
      },
    };
  }
  function call(prompt, json) {
    return fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: String(prompt).slice(0, 8000), json: !!json }) })
      .then(function (r) { return r.json().then(function (b) { if (!r.ok) { var e = new Error("ai"); e.code = b.code; throw e; } return b.text || ""; }); });
  }
  function sample(prompt, opts) {
    return call(prompt).then(function (t) { var r = { text: t }; if (opts && opts.onText) opts.onText(r); return r; });
  }
  sample.json = function (prompt) {
    return call(prompt, true).then(function (t) {
      var m = t.match(/[\[{][\s\S]*[\]}]/);
      return JSON.parse(m ? m[0] : t);
    });
  };
  var id = localStorage.getItem(KEY + "uid");
  if (!id) { id = "u" + Math.random().toString(36).slice(2, 10); localStorage.setItem(KEY + "uid", id); }
  var user = { id: function () { return Promise.resolve(id); }, profiles: function () { return Promise.resolve({}); } };
  var tools = { sample: sample, user: user, db: { collection: col } };
  window.claude = { use: function (n) { return Promise.resolve(tools[n] || null); } };
})();
