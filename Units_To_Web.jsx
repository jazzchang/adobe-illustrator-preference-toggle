// Web 模式：常规、描边、文字、东亚文字 -> 像素 (Pixels)
var prefs = app.preferences;

// 6 代表像素 (Pixels)
// 1. 修改“常规”单位
prefs.setIntegerPreference("rulerType", 6);

// 2. 修改“描边”单位
prefs.setIntegerPreference("strokeUnits", 6);

// 3. 修改“文字”单位
prefs.setIntegerPreference("text/units", 6);

// 4. 修改“东亚文字”单位
prefs.setIntegerPreference("text/asianunits", 6);

// 同时修改当前文档（如果有）的标尺单位
if (app.documents.length > 0) {
    app.activeDocument.rulerUnits = RulerUnits.Pixels;
}

alert("✅ 已切换至：网页模式\n常规/描边/文字/东亚文字 已全部改为【像素】");