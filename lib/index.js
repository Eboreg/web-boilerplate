/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/cjs.js!./node_modules/.pnpm/sass-loader@16.0.8_sass@1.109.0_webpack@5.113.0/node_modules/sass-loader/dist/cjs.js!./src/style.scss"
/*!****************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/cjs.js!./node_modules/.pnpm/sass-loader@16.0.8_sass@1.109.0_webpack@5.113.0/node_modules/sass-loader/dist/cjs.js!./src/style.scss ***!
  \****************************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/runtime/api.js */ "./node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `html {
  color-scheme: dark;
}

body {
  background-color: #1b1e20;
  box-sizing: border-box;
  color: white;
  font-family: sans-serif;
}

@media (prefers-color-scheme: light) {
  html {
    color-scheme: light;
  }
  body {
    background-color: white;
    color: black;
  }
}
.timeline {
  display: flex;
  flex-direction: column;
  gap: 30px;
  position: relative;
  padding-top: 2.5rem;
}
.timeline .group .group-title {
  margin: 0 0 1rem 0;
}
.timeline .group .lines {
  position: relative;
  height: 12rem;
}
.timeline .group .lines .line {
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: absolute;
  top: 0;
}
.timeline .group .lines .line .line-title {
  padding: 5px 10px;
  white-space: nowrap;
}
.timeline .group.red .line {
  background-color: darkred;
}
.timeline .group.yellow .line {
  background-color: darkgoldenrod;
}
.timeline .group.blue .line {
  background-color: darkblue;
}

.scale {
  display: flex;
  height: 100%;
  position: absolute;
}
.scale .legend {
  border-left: 1px solid darkgray;
  padding-left: 10px;
  width: 489px;
}`, "",{"version":3,"sources":["webpack://./src/style.scss"],"names":[],"mappings":"AAAA;EACI,kBAAA;AACJ;;AAEA;EACI,yBAAA;EACA,sBAAA;EACA,YAAA;EACA,uBAAA;AACJ;;AAEA;EACI;IACI,mBAAA;EACN;EAEE;IACI,uBAAA;IACA,YAAA;EAAN;AACF;AAGA;EACI,aAAA;EACA,sBAAA;EACA,SAAA;EACA,kBAAA;EACA,mBAAA;AADJ;AAIQ;EACI,kBAAA;AAFZ;AAKQ;EACI,kBAAA;EACA,aAAA;AAHZ;AAKY;EACI,kBAAA;EACA,aAAA;EACA,sBAAA;EACA,uBAAA;EACA,kBAAA;EACA,MAAA;AAHhB;AAKgB;EACI,iBAAA;EACA,mBAAA;AAHpB;AAQQ;EACI,yBAAA;AANZ;AAQQ;EACI,+BAAA;AANZ;AAQQ;EACI,0BAAA;AANZ;;AAWA;EACI,aAAA;EACA,YAAA;EACA,kBAAA;AARJ;AAUI;EACI,+BAAA;EACA,kBAAA;EACA,YAAA;AARR","sourcesContent":["html {\n    color-scheme: dark;\n}\n\nbody {\n    background-color: #1b1e20;\n    box-sizing: border-box;\n    color: white;\n    font-family: sans-serif;\n}\n\n@media (prefers-color-scheme: light) {\n    html {\n        color-scheme: light;\n    }\n\n    body {\n        background-color: white;\n        color: black;\n    }\n}\n\n.timeline {\n    display: flex;\n    flex-direction: column;\n    gap: 30px;\n    position: relative;\n    padding-top: 2.5rem;\n\n    .group {\n        .group-title {\n            margin: 0 0 1rem 0;\n        }\n\n        .lines {\n            position: relative;\n            height: 12rem;\n\n            .line {\n                border-radius: 5px;\n                display: flex;\n                flex-direction: column;\n                justify-content: center;\n                position: absolute;\n                top: 0;\n\n                .line-title {\n                    padding: 5px 10px;\n                    white-space: nowrap;\n                }\n            }\n        }\n\n        &.red .line {\n            background-color: darkred;\n        }\n        &.yellow .line {\n            background-color: darkgoldenrod;\n        }\n        &.blue .line {\n            background-color: darkblue;\n        }\n    }\n}\n\n.scale {\n    display: flex;\n    height: 100%;\n    position: absolute;\n\n    .legend {\n        border-left: 1px solid darkgray;\n        padding-left: 10px;\n        width: 489px;\n    }\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/runtime/api.js"
/*!*********************************************************************************************************!*\
  !*** ./node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/runtime/api.js ***!
  \*********************************************************************************************************/
(module) {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ "./node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/runtime/sourceMaps.js"
/*!****************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \****************************************************************************************************************/
(module) {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ },

/***/ "./src/style.scss"
/*!************************!*\
  !*** ./src/style.scss ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_cjs_js_node_modules_pnpm_sass_loader_16_0_8_sass_1_109_0_webpack_5_113_0_node_modules_sass_loader_dist_cjs_js_style_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/cjs.js!../node_modules/.pnpm/sass-loader@16.0.8_sass@1.109.0_webpack@5.113.0/node_modules/sass-loader/dist/cjs.js!./style.scss */ "./node_modules/.pnpm/css-loader@7.1.5_webpack@5.113.0/node_modules/css-loader/dist/cjs.js!./node_modules/.pnpm/sass-loader@16.0.8_sass@1.109.0_webpack@5.113.0/node_modules/sass-loader/dist/cjs.js!./src/style.scss");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_pnpm_style_loader_4_0_0_webpack_5_113_0_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_cjs_js_node_modules_pnpm_sass_loader_16_0_8_sass_1_109_0_webpack_5_113_0_node_modules_sass_loader_dist_cjs_js_style_scss__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_cjs_js_node_modules_pnpm_sass_loader_16_0_8_sass_1_109_0_webpack_5_113_0_node_modules_sass_loader_dist_cjs_js_style_scss__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_cjs_js_node_modules_pnpm_sass_loader_16_0_8_sass_1_109_0_webpack_5_113_0_node_modules_sass_loader_dist_cjs_js_style_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_pnpm_css_loader_7_1_5_webpack_5_113_0_node_modules_css_loader_dist_cjs_js_node_modules_pnpm_sass_loader_16_0_8_sass_1_109_0_webpack_5_113_0_node_modules_sass_loader_dist_cjs_js_style_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!**********************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \**********************************************************************************************************************************/
(module) {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ },

/***/ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!**************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \**************************************************************************************************************************/
(module) {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ },

/***/ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!****************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \****************************************************************************************************************************/
(module) {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ },

/***/ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!****************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \****************************************************************************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ },

/***/ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!*********************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \*********************************************************************************************************************/
(module) {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ },

/***/ "./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!***************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0/node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \***************************************************************************************************************************/
(module) {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
let exports = __webpack_exports__;
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
__webpack_require__(/*! ./style.scss */ "./src/style.scss");
const swedishPrimes = [
    { title: "Erik Gustaf Boström", from: new Date(1891, 6, 10), to: new Date(1900, 8, 12) },
    { title: "Fredrik von Otter", from: new Date(1900, 8, 12), to: new Date(1902, 6, 5) },
    { title: "Erik Gustaf Boström", from: new Date(1902, 6, 5), to: new Date(1905, 3, 13) },
    { title: "Johan Ramstedt", from: new Date(1905, 3, 13), to: new Date(1905, 7, 2) },
    { title: "Christian Lundeberg", from: new Date(1905, 7, 2), to: new Date(1905, 10, 7) },
    { title: "Karl Staaff", from: new Date(1905, 10, 7), to: new Date(1906, 4, 29) },
    { title: "Arvid Lindman", from: new Date(1906, 4, 29), to: new Date(1911, 9, 7) },
    { title: "Karl Staaff", from: new Date(1911, 9, 7), to: new Date(1914, 1, 17) },
    { title: "Hjalmar Hammarskjöld", from: new Date(1914, 1, 17), to: new Date(1917, 2, 30) },
    { title: "Carl Swartz", from: new Date(1917, 2, 30), to: new Date(1917, 9, 19) },
    { title: "Nils Edén", from: new Date(1917, 9, 19), to: new Date(1920, 2, 10) },
    { title: "Hjalmar Branting", from: new Date(1920, 2, 10), to: new Date(1920, 9, 27) },
    { title: "Louis De Geer d.y.", from: new Date(1920, 9, 27), to: new Date(1921, 1, 23) },
    { title: "Oscar von Sydow", from: new Date(1921, 1, 23), to: new Date(1921, 9, 13) },
    { title: "Hjalmar Branting", from: new Date(1921, 9, 13), to: new Date(1923, 3, 19) },
    { title: "Ernst Trygger", from: new Date(1923, 3, 19), to: new Date(1924, 9, 18) },
    { title: "Hjalmar Branting", from: new Date(1924, 9, 18), to: new Date(1925, 0, 24) },
    { title: "Rickard Sandler", from: new Date(1925, 0, 24), to: new Date(1926, 5, 7) },
    { title: "Carl Gustaf Ekman", from: new Date(1926, 5, 7), to: new Date(1928, 9, 2) },
    { title: "Arvid Lindman", from: new Date(1928, 9, 2), to: new Date(1930, 5, 7) },
    { title: "Carl Gustaf Ekman", from: new Date(1930, 5, 7), to: new Date(1932, 7, 6) },
    { title: "Felix Hamrin", from: new Date(1932, 7, 6), to: new Date(1932, 8, 24) },
    { title: "Per Albin Hansson", from: new Date(1932, 8, 24), to: new Date(1936, 5, 19) },
    { title: "Axel Pehrsson-Bramstorp", from: new Date(1936, 5, 19), to: new Date(1936, 8, 28) },
    { title: "Per Albin Hansson", from: new Date(1936, 8, 28), to: new Date(1946, 9, 6) },
    { title: "Östen Undén", from: new Date(1946, 9, 6), to: new Date(1946, 9, 11) },
    { title: "Tage Erlander", from: new Date(1946, 9, 11), to: new Date(1969, 9, 14) },
    { title: "Olof Palme", from: new Date(1969, 9, 14), to: new Date(1976, 9, 8) },
    { title: "Thorbjörn Fälldin", from: new Date(1976, 9, 8), to: new Date(1978, 9, 18) },
    { title: "Ola Ullsten", from: new Date(1978, 9, 18), to: new Date(1979, 9, 12) },
    { title: "Thorbjörn Fälldin", from: new Date(1979, 9, 12), to: new Date(1982, 9, 8) },
    { title: "Olof Palme", from: new Date(1982, 9, 8), to: new Date(1986, 1, 28) },
    { title: "Ingvar Carlsson", from: new Date(1986, 2, 1), to: new Date(1991, 9, 4) },
    { title: "Carl Bildt", from: new Date(1991, 9, 4), to: new Date(1994, 9, 7) },
    { title: "Ingvar Carlsson", from: new Date(1994, 9, 7), to: new Date(1996, 2, 22) },
    { title: "Göran Persson", from: new Date(1996, 2, 22), to: new Date(2006, 9, 6) },
    { title: "Fredrik Reinfeldt", from: new Date(2006, 9, 6), to: new Date(2014, 9, 3) },
    { title: "Stefan Löfven", from: new Date(2014, 9, 3), to: new Date(2021, 10, 30) },
    { title: "Magdalena Andersson", from: new Date(2021, 10, 30), to: new Date(2022, 9, 18) },
    { title: "Ulf Kristersson", from: new Date(2022, 9, 18), to: new Date(2025, 1, 2) },
];
const russianLeaders = [
    { title: "Nikolaj II", from: new Date(1894, 10, 1), to: new Date(1917, 2, 15) },
    { title: "Georgij Lvov", from: new Date(1917, 2, 15), to: new Date(1917, 6, 20) },
    { title: "Aleksandr Kerenskij", from: new Date(1917, 6, 21), to: new Date(1917, 10, 7) },
    { title: "Vladimir Lenin", from: new Date(1917, 10, 8), to: new Date(1924, 0, 21) },
    { title: "Josef Stalin", from: new Date(1924, 0, 21), to: new Date(1953, 2, 5) },
    { title: "Georgij Malenkov", from: new Date(1953, 2, 5), to: new Date(1953, 8, 7) },
    { title: "Nikita Chrusjtjov", from: new Date(1953, 8, 7), to: new Date(1964, 9, 14) },
    { title: "Leonid Brezjnev", from: new Date(1964, 9, 14), to: new Date(1982, 9, 10) },
    { title: "Jurij Andropov", from: new Date(1982, 9, 10), to: new Date(1984, 1, 9) },
    { title: "Konstantin Tjernenko", from: new Date(1984, 1, 9), to: new Date(1985, 2, 10) },
    { title: "Michail Gorbatjov", from: new Date(1985, 2, 11), to: new Date(1991, 11, 25) },
    { title: "Boris Jeltsin", from: new Date(1991, 11, 25), to: new Date(1999, 11, 31) },
    { title: "Vladimir Putin", from: new Date(1999, 11, 31), to: new Date(2008, 4, 7) },
    { title: "Dmitrij Medvedev", from: new Date(2008, 4, 7), to: new Date(2012, 4, 7) },
    { title: "Vladimir Putin", from: new Date(2012, 4, 7), to: new Date(2025, 1, 2) },
];
const usPresidents = [
    { title: "William McKinley", from: new Date(1897, 2, 4), to: new Date(1901, 8, 14) },
    { title: "Theodore Roosevelt", from: new Date(1901, 8, 14), to: new Date(1909, 2, 4) },
    { title: "William Howard Taft", from: new Date(1909, 2, 4), to: new Date(1913, 2, 4) },
    { title: "Woodrow Wilson", from: new Date(1913, 2, 4), to: new Date(1921, 2, 4) },
    { title: "Warren G. Harding", from: new Date(1921, 2, 4), to: new Date(1923, 7, 2) },
    { title: "Calvin Coolidge", from: new Date(1923, 7, 2), to: new Date(1929, 2, 4) },
    { title: "Herbert Hoover", from: new Date(1929, 2, 4), to: new Date(1933, 2, 4) },
    { title: "Franklin D. Roosevelt", from: new Date(1933, 2, 4), to: new Date(1945, 3, 12) },
    { title: "Harry S. Truman", from: new Date(1945, 3, 12), to: new Date(1953, 0, 20) },
    { title: "Dwight D. Eisenhower", from: new Date(1953, 0, 20), to: new Date(1961, 0, 20) },
    { title: "John F. Kennedy", from: new Date(1961, 0, 20), to: new Date(1963, 10, 22) },
    { title: "Lyndon B. Johnson", from: new Date(1963, 10, 22), to: new Date(1969, 0, 20) },
    { title: "Richard Nixon", from: new Date(1969, 0, 20), to: new Date(1974, 7, 9) },
    { title: "Gerald Ford", from: new Date(1974, 7, 9), to: new Date(1977, 0, 20) },
    { title: "Jimmy Carter", from: new Date(1977, 0, 20), to: new Date(1981, 0, 20) },
    { title: "Ronald Reagan", from: new Date(1981, 0, 20), to: new Date(1989, 0, 20) },
    { title: "George H.W. Bush", from: new Date(1989, 0, 20), to: new Date(1993, 0, 20) },
    { title: "Bill Clinton", from: new Date(1993, 0, 20), to: new Date(2001, 0, 20) },
    { title: "George W. Bush", from: new Date(2001, 0, 20), to: new Date(2009, 0, 20) },
    { title: "Barack Obama", from: new Date(2009, 0, 20), to: new Date(2017, 0, 20) },
    { title: "Donald Trump", from: new Date(2017, 0, 20), to: new Date(2021, 0, 20) },
    { title: "Joe Biden", from: new Date(2021, 0, 20), to: new Date(2025, 0, 20) },
    { title: "Donald Trump", from: new Date(2025, 0, 20), to: new Date(2025, 1, 2) },
];
const STARTDATE = new Date(1900, 0, 1);
function msToPx(ms) {
    return ms / 1000 / 60 / 60 / 24 / 365.25 * 50;
}
function addLine(parent, line, top) {
    const widthMs = line.to.getTime() - line.from.getTime();
    const widthPx = msToPx(widthMs);
    const offsetMs = line.from.getTime() - STARTDATE.getTime();
    const offsetPx = msToPx(offsetMs);
    const lineElem = document.createElement("div");
    const titleElem = document.createElement("div");
    lineElem.classList.add("line");
    lineElem.style.left = `${offsetPx}px`;
    lineElem.style.width = `${widthPx}px`;
    lineElem.style.top = `${top}rem`;
    titleElem.classList.add("line-title");
    titleElem.textContent = line.title;
    lineElem.appendChild(titleElem);
    parent.appendChild(lineElem);
}
function renderGroup(color, groupTitle, lines) {
    const timeline = document.querySelector(".timeline");
    if (timeline instanceof HTMLElement) {
        const groupElem = document.createElement("div");
        const titleElem = document.createElement("h3");
        const linesElem = document.createElement("div");
        titleElem.classList.add("group-title");
        titleElem.textContent = groupTitle;
        linesElem.classList.add("lines");
        groupElem.appendChild(titleElem);
        groupElem.appendChild(linesElem);
        groupElem.classList.add("group", color);
        timeline.appendChild(groupElem);
        for (let idx = 0; idx < lines.length; idx++) {
            const line = lines[idx];
            const top = (idx % 4) * 2;
            addLine(linesElem, line, top);
        }
    }
}
renderGroup("yellow", "Statsministrar", swedishPrimes);
renderGroup("blue", "USA-presidenter", usPresidents);
renderGroup("red", "Ryska ledare", russianLeaders);

})();

/******/ })()
;
//# sourceMappingURL=index.js.map