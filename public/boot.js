(function () {
  var key = "aitek-hub-settings";
  var themes = { light: 1, dark: 1, system: 1 };
  var densities = { comfortable: 1, compact: 1 };
  var motions = { system: 1, reduce: 1, allow: 1 };
  var theme = "system";
  var density = "comfortable";
  var motion = "system";
  try {
    var raw = localStorage.getItem(key);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (themes[parsed.theme]) theme = parsed.theme;
        if (densities[parsed.density]) density = parsed.density;
        if (motions[parsed.motion]) motion = parsed.motion;
      }
    }
  } catch (error) {
    theme = "system";
  }
  var root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.density = density;
  root.dataset.motion = motion;
})();
