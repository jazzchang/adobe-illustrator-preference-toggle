// 印刷模式：常规、描边、文字、东亚文字 -> 点 (Points)
var prefs = app.preferences;

// 1 代表点 (Points)
// 1. 修改“常规”单位
prefs.setIntegerPreference("rulerType", 1);

// 2. 修改“描边”单位
prefs.setIntegerPreference("strokeUnits", 1);

// 3. 修改“文字”单位
prefs.setIntegerPreference("text/units", 1);

// 4. 修改“东亚文字”单位
prefs.setIntegerPreference("text/asianunits", 1);

// 同时修改当前文档（如果有）的标尺单位
if (app.documents.length > 0) {
    app.activeDocument.rulerUnits = RulerUnits.Points;
}

alert("🎨 已切换至：印刷模式\n常规/描边/文字/东亚文字 已全部改为【点】");