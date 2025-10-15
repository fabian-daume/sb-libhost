'use strict';

var require$$0 = require('react');
var classNames = require('classnames');
var ReactDOM = require('react-dom');
var reactTransitionGroup = require('react-transition-group');

var jsxRuntime = {exports: {}};

var reactJsxRuntime_production = {};

/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredReactJsxRuntime_production;

function requireReactJsxRuntime_production () {
	if (hasRequiredReactJsxRuntime_production) return reactJsxRuntime_production;
	hasRequiredReactJsxRuntime_production = 1;
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
	  REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	function jsxProd(type, config, maybeKey) {
	  var key = null;
	  void 0 !== maybeKey && (key = "" + maybeKey);
	  void 0 !== config.key && (key = "" + config.key);
	  if ("key" in config) {
	    maybeKey = {};
	    for (var propName in config)
	      "key" !== propName && (maybeKey[propName] = config[propName]);
	  } else maybeKey = config;
	  config = maybeKey.ref;
	  return {
	    $$typeof: REACT_ELEMENT_TYPE,
	    type: type,
	    key: key,
	    ref: void 0 !== config ? config : null,
	    props: maybeKey
	  };
	}
	reactJsxRuntime_production.Fragment = REACT_FRAGMENT_TYPE;
	reactJsxRuntime_production.jsx = jsxProd;
	reactJsxRuntime_production.jsxs = jsxProd;
	return reactJsxRuntime_production;
}

var reactJsxRuntime_development = {};

/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredReactJsxRuntime_development;

function requireReactJsxRuntime_development () {
	if (hasRequiredReactJsxRuntime_development) return reactJsxRuntime_development;
	hasRequiredReactJsxRuntime_development = 1;
	"production" !== process.env.NODE_ENV &&
	  (function () {
	    function getComponentNameFromType(type) {
	      if (null == type) return null;
	      if ("function" === typeof type)
	        return type.$$typeof === REACT_CLIENT_REFERENCE
	          ? null
	          : type.displayName || type.name || null;
	      if ("string" === typeof type) return type;
	      switch (type) {
	        case REACT_FRAGMENT_TYPE:
	          return "Fragment";
	        case REACT_PROFILER_TYPE:
	          return "Profiler";
	        case REACT_STRICT_MODE_TYPE:
	          return "StrictMode";
	        case REACT_SUSPENSE_TYPE:
	          return "Suspense";
	        case REACT_SUSPENSE_LIST_TYPE:
	          return "SuspenseList";
	        case REACT_ACTIVITY_TYPE:
	          return "Activity";
	      }
	      if ("object" === typeof type)
	        switch (
	          ("number" === typeof type.tag &&
	            console.error(
	              "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
	            ),
	          type.$$typeof)
	        ) {
	          case REACT_PORTAL_TYPE:
	            return "Portal";
	          case REACT_CONTEXT_TYPE:
	            return type.displayName || "Context";
	          case REACT_CONSUMER_TYPE:
	            return (type._context.displayName || "Context") + ".Consumer";
	          case REACT_FORWARD_REF_TYPE:
	            var innerType = type.render;
	            type = type.displayName;
	            type ||
	              ((type = innerType.displayName || innerType.name || ""),
	              (type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef"));
	            return type;
	          case REACT_MEMO_TYPE:
	            return (
	              (innerType = type.displayName || null),
	              null !== innerType
	                ? innerType
	                : getComponentNameFromType(type.type) || "Memo"
	            );
	          case REACT_LAZY_TYPE:
	            innerType = type._payload;
	            type = type._init;
	            try {
	              return getComponentNameFromType(type(innerType));
	            } catch (x) {}
	        }
	      return null;
	    }
	    function testStringCoercion(value) {
	      return "" + value;
	    }
	    function checkKeyStringCoercion(value) {
	      try {
	        testStringCoercion(value);
	        var JSCompiler_inline_result = !1;
	      } catch (e) {
	        JSCompiler_inline_result = true;
	      }
	      if (JSCompiler_inline_result) {
	        JSCompiler_inline_result = console;
	        var JSCompiler_temp_const = JSCompiler_inline_result.error;
	        var JSCompiler_inline_result$jscomp$0 =
	          ("function" === typeof Symbol &&
	            Symbol.toStringTag &&
	            value[Symbol.toStringTag]) ||
	          value.constructor.name ||
	          "Object";
	        JSCompiler_temp_const.call(
	          JSCompiler_inline_result,
	          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
	          JSCompiler_inline_result$jscomp$0
	        );
	        return testStringCoercion(value);
	      }
	    }
	    function getTaskName(type) {
	      if (type === REACT_FRAGMENT_TYPE) return "<>";
	      if (
	        "object" === typeof type &&
	        null !== type &&
	        type.$$typeof === REACT_LAZY_TYPE
	      )
	        return "<...>";
	      try {
	        var name = getComponentNameFromType(type);
	        return name ? "<" + name + ">" : "<...>";
	      } catch (x) {
	        return "<...>";
	      }
	    }
	    function getOwner() {
	      var dispatcher = ReactSharedInternals.A;
	      return null === dispatcher ? null : dispatcher.getOwner();
	    }
	    function UnknownOwner() {
	      return Error("react-stack-top-frame");
	    }
	    function hasValidKey(config) {
	      if (hasOwnProperty.call(config, "key")) {
	        var getter = Object.getOwnPropertyDescriptor(config, "key").get;
	        if (getter && getter.isReactWarning) return false;
	      }
	      return void 0 !== config.key;
	    }
	    function defineKeyPropWarningGetter(props, displayName) {
	      function warnAboutAccessingKey() {
	        specialPropKeyWarningShown ||
	          ((specialPropKeyWarningShown = true),
	          console.error(
	            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
	            displayName
	          ));
	      }
	      warnAboutAccessingKey.isReactWarning = true;
	      Object.defineProperty(props, "key", {
	        get: warnAboutAccessingKey,
	        configurable: true
	      });
	    }
	    function elementRefGetterWithDeprecationWarning() {
	      var componentName = getComponentNameFromType(this.type);
	      didWarnAboutElementRef[componentName] ||
	        ((didWarnAboutElementRef[componentName] = true),
	        console.error(
	          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
	        ));
	      componentName = this.props.ref;
	      return void 0 !== componentName ? componentName : null;
	    }
	    function ReactElement(type, key, props, owner, debugStack, debugTask) {
	      var refProp = props.ref;
	      type = {
	        $$typeof: REACT_ELEMENT_TYPE,
	        type: type,
	        key: key,
	        props: props,
	        _owner: owner
	      };
	      null !== (void 0 !== refProp ? refProp : null)
	        ? Object.defineProperty(type, "ref", {
	            enumerable: false,
	            get: elementRefGetterWithDeprecationWarning
	          })
	        : Object.defineProperty(type, "ref", { enumerable: false, value: null });
	      type._store = {};
	      Object.defineProperty(type._store, "validated", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: 0
	      });
	      Object.defineProperty(type, "_debugInfo", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: null
	      });
	      Object.defineProperty(type, "_debugStack", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: debugStack
	      });
	      Object.defineProperty(type, "_debugTask", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: debugTask
	      });
	      Object.freeze && (Object.freeze(type.props), Object.freeze(type));
	      return type;
	    }
	    function jsxDEVImpl(
	      type,
	      config,
	      maybeKey,
	      isStaticChildren,
	      debugStack,
	      debugTask
	    ) {
	      var children = config.children;
	      if (void 0 !== children)
	        if (isStaticChildren)
	          if (isArrayImpl(children)) {
	            for (
	              isStaticChildren = 0;
	              isStaticChildren < children.length;
	              isStaticChildren++
	            )
	              validateChildKeys(children[isStaticChildren]);
	            Object.freeze && Object.freeze(children);
	          } else
	            console.error(
	              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
	            );
	        else validateChildKeys(children);
	      if (hasOwnProperty.call(config, "key")) {
	        children = getComponentNameFromType(type);
	        var keys = Object.keys(config).filter(function (k) {
	          return "key" !== k;
	        });
	        isStaticChildren =
	          0 < keys.length
	            ? "{key: someKey, " + keys.join(": ..., ") + ": ...}"
	            : "{key: someKey}";
	        didWarnAboutKeySpread[children + isStaticChildren] ||
	          ((keys =
	            0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}"),
	          console.error(
	            'A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />',
	            isStaticChildren,
	            children,
	            keys,
	            children
	          ),
	          (didWarnAboutKeySpread[children + isStaticChildren] = true));
	      }
	      children = null;
	      void 0 !== maybeKey &&
	        (checkKeyStringCoercion(maybeKey), (children = "" + maybeKey));
	      hasValidKey(config) &&
	        (checkKeyStringCoercion(config.key), (children = "" + config.key));
	      if ("key" in config) {
	        maybeKey = {};
	        for (var propName in config)
	          "key" !== propName && (maybeKey[propName] = config[propName]);
	      } else maybeKey = config;
	      children &&
	        defineKeyPropWarningGetter(
	          maybeKey,
	          "function" === typeof type
	            ? type.displayName || type.name || "Unknown"
	            : type
	        );
	      return ReactElement(
	        type,
	        children,
	        maybeKey,
	        getOwner(),
	        debugStack,
	        debugTask
	      );
	    }
	    function validateChildKeys(node) {
	      isValidElement(node)
	        ? node._store && (node._store.validated = 1)
	        : "object" === typeof node &&
	          null !== node &&
	          node.$$typeof === REACT_LAZY_TYPE &&
	          ("fulfilled" === node._payload.status
	            ? isValidElement(node._payload.value) &&
	              node._payload.value._store &&
	              (node._payload.value._store.validated = 1)
	            : node._store && (node._store.validated = 1));
	    }
	    function isValidElement(object) {
	      return (
	        "object" === typeof object &&
	        null !== object &&
	        object.$$typeof === REACT_ELEMENT_TYPE
	      );
	    }
	    var React = require$$0,
	      REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
	      REACT_PORTAL_TYPE = Symbol.for("react.portal"),
	      REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"),
	      REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"),
	      REACT_PROFILER_TYPE = Symbol.for("react.profiler"),
	      REACT_CONSUMER_TYPE = Symbol.for("react.consumer"),
	      REACT_CONTEXT_TYPE = Symbol.for("react.context"),
	      REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"),
	      REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"),
	      REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"),
	      REACT_MEMO_TYPE = Symbol.for("react.memo"),
	      REACT_LAZY_TYPE = Symbol.for("react.lazy"),
	      REACT_ACTIVITY_TYPE = Symbol.for("react.activity"),
	      REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"),
	      ReactSharedInternals =
	        React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
	      hasOwnProperty = Object.prototype.hasOwnProperty,
	      isArrayImpl = Array.isArray,
	      createTask = console.createTask
	        ? console.createTask
	        : function () {
	            return null;
	          };
	    React = {
	      react_stack_bottom_frame: function (callStackForError) {
	        return callStackForError();
	      }
	    };
	    var specialPropKeyWarningShown;
	    var didWarnAboutElementRef = {};
	    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(
	      React,
	      UnknownOwner
	    )();
	    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
	    var didWarnAboutKeySpread = {};
	    reactJsxRuntime_development.Fragment = REACT_FRAGMENT_TYPE;
	    reactJsxRuntime_development.jsx = function (type, config, maybeKey) {
	      var trackActualOwner =
	        1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
	      return jsxDEVImpl(
	        type,
	        config,
	        maybeKey,
	        false,
	        trackActualOwner
	          ? Error("react-stack-top-frame")
	          : unknownOwnerDebugStack,
	        trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
	      );
	    };
	    reactJsxRuntime_development.jsxs = function (type, config, maybeKey) {
	      var trackActualOwner =
	        1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
	      return jsxDEVImpl(
	        type,
	        config,
	        maybeKey,
	        true,
	        trackActualOwner
	          ? Error("react-stack-top-frame")
	          : unknownOwnerDebugStack,
	        trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
	      );
	    };
	  })();
	return reactJsxRuntime_development;
}

var hasRequiredJsxRuntime;

function requireJsxRuntime () {
	if (hasRequiredJsxRuntime) return jsxRuntime.exports;
	hasRequiredJsxRuntime = 1;

	if (process.env.NODE_ENV === 'production') {
	  jsxRuntime.exports = requireReactJsxRuntime_production();
	} else {
	  jsxRuntime.exports = requireReactJsxRuntime_development();
	}
	return jsxRuntime.exports;
}

var jsxRuntimeExports = requireJsxRuntime();

var styles$f = {"button":"x-button","button--critical":"x-button--critical","button--tertiary":"x-button--tertiary","button--fg-dark":"x-button--fg-dark","button--primary":"x-button--primary","button--secondary":"x-button--secondary","button--icon-only":"x-button--icon-only","button--plain":"x-button--plain","button--full-width":"x-button--full-width","button--loading":"x-button--loading","button__spinner":"x-button__spinner"};

var styles$e = {"icon":"x-icon","icon--subdued":"x-icon--subdued","icon--info":"x-icon--info","icon--success":"x-icon--success","icon--critical":"x-icon--critical","icon--warning":"x-icon--warning"};

const Icon = ({ source, tone, size = 20, className, accessibilityLabel, }) => {
    const iconClasses = classNames(styles$e.icon, tone && styles$e[`icon--${tone}`], className);
    const containerProps = {
        className: iconClasses,
        "aria-label": accessibilityLabel,
    };
    if (typeof source === "string") {
        return (jsxRuntimeExports.jsx("svg", { ...containerProps, width: size, height: size, children: jsxRuntimeExports.jsx("use", { href: `#${source}` }) }));
    }
    const SvgComponent = source;
    const componentProps = {
        width: size,
        height: size,
    };
    return jsxRuntimeExports.jsx(SvgComponent, { ...containerProps, ...componentProps });
};

var styles$d = {"text--block":"x-text--block","text--start":"x-text--start","text--center":"x-text--center","text--end":"x-text--end","text--justify":"x-text--justify","text--subdued":"x-text--subdued","text--success":"x-text--success","text--critical":"x-text--critical","text--caution":"x-text--caution","text--heading3xl":"x-text--heading3xl","text--heading2xl":"x-text--heading2xl","text--headingXl":"x-text--headingXl","text--headingLg":"x-text--headingLg","text--headingMd":"x-text--headingMd","text--headingSm":"x-text--headingSm","text--headingXs":"x-text--headingXs","text--bodyLg":"x-text--bodyLg","text--bodyMd":"x-text--bodyMd","text--bodySm":"x-text--bodySm","text--bodyXs":"x-text--bodyXs","text--regular":"x-text--regular","text--medium":"x-text--medium","text--semibold":"x-text--semibold","text--bold":"x-text--bold","text--break-word":"x-text--break-word","text--numeric":"x-text--numeric","text--truncate":"x-text--truncate","text--line-through":"x-text--line-through"};

const Text = ({ alignment, as: Component, breakWord, block, children, tone, fontWeight, id, numeric, truncate, variant, textDecorationLine, visuallyHidden, ariaHidden, }) => {
    const finalClassNames = classNames(
    // Dynamische Klassen basierend auf String-Props
    alignment && styles$d[`text--${alignment}`], variant && styles$d[`text--${variant}`], fontWeight && styles$d[`text--${fontWeight}`], tone && styles$d[`text--${tone}`], 
    // Utility-Klassen basierend auf booleschen Props
    block && styles$d["text--block"], breakWord && styles$d["text--break-word"], numeric && styles$d["text--numeric"], truncate && styles$d["text--truncate"], textDecorationLine && styles$d["text--line-through"], visuallyHidden && "sr-only");
    return (jsxRuntimeExports.jsx(Component, { className: finalClassNames, id: id, "aria-hidden": ariaHidden, children: children }));
};

var styles$c = {"spinner__icon":"x-spinner__icon","rotate":"x-rotate","spinner__circle":"x-spinner__circle","spinner--small":"x-spinner--small","spinner--medium":"x-spinner--medium","spinner--large":"x-spinner--large"};

const Spinner = ({ size, accessibilityLabel }) => {
    const finalClassNames = classNames(styles$c.spinner, styles$c[`spinner--${size}`]);
    return (jsxRuntimeExports.jsxs("div", { className: finalClassNames, children: [jsxRuntimeExports.jsx("svg", { className: styles$c.spinner__icon, viewBox: "0 0 50 50", children: jsxRuntimeExports.jsx("circle", { className: styles$c.spinner__circle, cx: "25", cy: "25", r: "20" }) }), jsxRuntimeExports.jsx("span", { role: "status", className: "sr-only", children: accessibilityLabel })] }));
};

const Button = ({ children, id, tone, variant = "secondary", fullWidth, disclosure, icon, role, onClick, onFocus, submit, disabled, loading, ariaControls, ariaExpanded, ariaDescribedBy, ariaChecked, ariaLabel, accessibilityLabel, onMouseEnter, onTouchStart, }) => {
    const isDisabled = disabled || loading;
    const isIconOnly = icon && !children;
    const finalClassNames = classNames(styles$f.button, styles$f[`button--${variant}`], tone && styles$f[`button--${tone}`], fullWidth && styles$f["button--full-width"], loading && styles$f["button--loading"], isIconOnly && styles$f["button--icon-only"]);
    let disclosureIconSource = "";
    if (disclosure === true) {
        // Default disclosure icon if prop is just 'true'
        disclosureIconSource = "ic-Select";
    }
    else if (typeof disclosure === "string") {
        // Specific disclosure icon
        if (disclosure === "up")
            disclosureIconSource = "ic-ChevronUp";
        else if (disclosure === "down")
            disclosureIconSource = "ic-ChevronDown";
        else if (disclosure === "select")
            disclosureIconSource = "ic-Select";
    }
    const content = (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [icon && jsxRuntimeExports.jsx(Icon, { source: icon, size: 20 }), children && (jsxRuntimeExports.jsx(Text, { variant: "bodySm", fontWeight: "medium", as: "span", children: children })), disclosureIconSource && jsxRuntimeExports.jsx(Icon, { source: disclosureIconSource, size: 20 })] }));
    return (jsxRuntimeExports.jsxs("button", { id: id, style: styles$f, className: finalClassNames, onClick: onClick, onFocus: onFocus, role: role, type: submit ? "submit" : "button", disabled: isDisabled, "aria-controls": ariaControls, "aria-expanded": ariaExpanded, "aria-describedby": ariaDescribedBy, "aria-checked": ariaChecked, "aria-label": ariaLabel, onMouseEnter: onMouseEnter, onTouchStart: onTouchStart, children: [accessibilityLabel && (jsxRuntimeExports.jsx("span", { className: "sr-only", children: accessibilityLabel })), loading && (jsxRuntimeExports.jsx("div", { className: styles$f["button__spinner"], children: jsxRuntimeExports.jsx(Spinner, { size: "small", accessibilityLabel: "Loading" }) })), content] }));
};

var styles$b = {"text-field":"x-text-field","text-field__prefix":"x-text-field__prefix","text-field__suffix":"x-text-field__suffix","text-field__input":"x-text-field__input","text-field__number-spinner":"x-text-field__number-spinner","text-field--disabled":"x-text-field--disabled","text-field__label":"x-text-field__label","text-field__helpText":"x-text-field__helpText","text-field__loading-spinner":"x-text-field__loading-spinner","text-field__character-counter":"x-text-field__character-counter","text-field__password-toggle":"x-text-field__password-toggle","text-field__clear-button":"x-text-field__clear-button","text-field__segment":"x-text-field__segment","text-field__label-wrapper":"x-text-field__label-wrapper","text-field__input-wrapper":"x-text-field__input-wrapper","text-field__backdrop":"x-text-field__backdrop","text-field__error":"x-text-field__error"};

const NumberSpinner = ({ value, onChange }) => {
    const adjustValue = (amount) => {
        const newValue = (parseFloat(value) || 0) + amount;
        onChange(newValue.toString());
    };
    return (jsxRuntimeExports.jsxs("div", { className: styles$b["text-field__number-spinner"], children: [jsxRuntimeExports.jsx("button", { type: "button", onClick: () => adjustValue(1), "aria-label": "Increase value", className: styles$b["text-field__segment"], children: jsxRuntimeExports.jsx("span", { children: jsxRuntimeExports.jsx(Icon, { source: "ic-ChevronUp", size: 16 }) }) }), jsxRuntimeExports.jsx("button", { type: "button", onClick: () => adjustValue(-1), "aria-label": "Decrease value", className: styles$b["text-field__segment"], children: jsxRuntimeExports.jsx("span", { children: jsxRuntimeExports.jsx(Icon, { source: "ic-ChevronDown", size: 16 }) }) })] }));
};

const ClearButton = ({ onClick, disabled }) => (jsxRuntimeExports.jsx("button", { type: "button", className: styles$b["text-field__clear-button"], onClick: onClick, disabled: disabled, "aria-label": "Clear", children: jsxRuntimeExports.jsx(Icon, { source: "ic-CrossCircle", size: 16 }) }));

const CharacterCounter = ({ currentLength, maxLength, focus, }) => (jsxRuntimeExports.jsx("div", { className: styles$b["text-field__character-counter"], ...(focus && { "aria-live": "polite" }), "aria-atomic": "true", "aria-label": `${currentLength} of ${maxLength} characters used`, children: jsxRuntimeExports.jsx(Text, { as: "span", variant: "bodyMd", ariaHidden: true, children: `${currentLength}/${maxLength}` }) }));

const PasswordToggle = ({ isPasswordVisible, onClick, disabled, }) => (jsxRuntimeExports.jsx("button", { type: "button", className: styles$b["text-field__password-toggle"], onClick: onClick, "aria-label": isPasswordVisible ? "Hide password" : "Show password", disabled: disabled, children: jsxRuntimeExports.jsx(Icon, { source: isPasswordVisible ? "ic-PasswordHidden" : "ic-PasswordVisible", size: 20 }) }));

var styles$a = {"inline-error":"x-inline-error"};

const InlineError = ({ message, fieldID }) => {
    return (jsxRuntimeExports.jsxs("div", { id: `${fieldID}`, className: styles$a["inline-error"], children: [jsxRuntimeExports.jsx(Icon, { source: "ic-CrossCircle", size: 16 }), jsxRuntimeExports.jsx(Text, { as: "span", tone: "critical", variant: "bodyMd", children: message })] }));
};

const TextField = ({ id: idProp, label, labelHidden, requiredIndicator, prefix, suffix, placeholder, value, onChange, onClearButtonClick, onSpinnerChange, autoComplete, readOnly, disabled, selectOnFocus, clearButton, verticalContent, helpText, type, minLength, maxLength, characterCounter, loading, ariaLabelledBy, pattern, ariaDescribedBy, focused, ariaInvalid, error, labelAction, onFocus, onBlur, onKeyDown, multiline, spellCheck, ariaOwns, ariaExpanded, ariaControls, ariaActiveDescendant, ariaAutocomplete, autoFocus, role, min, max, }) => {
    const [passwordVisible, setPasswordVisible] = require$$0.useState(false);
    const [focus, setFocus] = require$$0.useState(false);
    const inputRef = require$$0.useRef(null);
    const textAreaRef = require$$0.useRef(null);
    const uniqId = require$$0.useId();
    const id = idProp ?? uniqId;
    const prefixId = `${id}-prefix`;
    const suffixId = `${id}-suffix`;
    const maxLengthId = `${id}-maxLength`;
    const errorId = `${id}-error`;
    const helpTextId = `${id}-help`;
    const verticalContentId = `${id}-vertical-content`;
    const inputType = passwordVisible ? "text" : type;
    // Create an array to collect multiple descriptive IDs for aria-describedby
    const describedBy = [];
    if (characterCounter && maxLength)
        describedBy.push(maxLengthId);
    if (error)
        describedBy.push(errorId);
    if (helpText)
        describedBy.push(helpTextId);
    if (verticalContent)
        describedBy.push(verticalContentId);
    if (ariaDescribedBy)
        describedBy.push(ariaDescribedBy);
    // Combine all IDs into a string for aria-describedby
    const ariaDescribedByValue = describedBy.length > 0 ? describedBy.join(" ") : undefined;
    const handleChange = (event) => {
        onChange?.(event.currentTarget.value);
    };
    const handleClearButtonClick = () => {
        onClearButtonClick?.(id);
    };
    const handleFocus = () => {
        if (selectOnFocus) {
            inputRef.current?.select();
        }
        setFocus(true);
        onFocus?.();
    };
    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };
    const isMultiline = multiline === true || typeof multiline === "number";
    const rowsValue = typeof multiline === "number" ? multiline : undefined;
    require$$0.useEffect(() => {
        if (focused) {
            const element = isMultiline ? textAreaRef.current : inputRef.current;
            element?.focus();
        }
    }, [focused]);
    return (jsxRuntimeExports.jsxs("div", { className: `${styles$b["text-field"]} ${disabled ? styles$b["text-field--disabled"] : ""}`, children: [label && (jsxRuntimeExports.jsxs("div", { className: styles$b["text-field__label-wrapper"], children: [labelHidden ? (jsxRuntimeExports.jsxs("label", { htmlFor: id, className: styles$b["text-field__label"], children: [label, requiredIndicator && (jsxRuntimeExports.jsx("span", { className: styles$b["text-field__required"], children: "*" }))] })) : (jsxRuntimeExports.jsxs("label", { htmlFor: id, className: styles$b["text-field__label"], children: [label, requiredIndicator && (jsxRuntimeExports.jsx("span", { className: styles$b["text-field__required"], children: "*" }))] })), labelAction && (jsxRuntimeExports.jsx(Button, { variant: "plain", onClick: labelAction.onClick, "aria-label": labelAction.content, children: labelAction.content }))] })), verticalContent && (jsxRuntimeExports.jsx("div", { id: verticalContentId, className: styles$b["text-field__vertical-content"], children: verticalContent })), jsxRuntimeExports.jsxs("div", { className: styles$b["text-field__input-wrapper"], children: [prefix && (jsxRuntimeExports.jsx("div", { id: prefixId, className: styles$b["text-field__prefix"], children: prefix })), isMultiline ? (jsxRuntimeExports.jsx("textarea", { 
                        // Identification & Reference
                        id: id, ref: textAreaRef, 
                        // Type & Value
                        role: role, value: value, placeholder: placeholder, 
                        // Event Handler
                        onChange: handleChange, onFocus: handleFocus, onBlur: onBlur, onKeyDown: onKeyDown, 
                        // Status & Accessibility
                        readOnly: readOnly, disabled: disabled, ...(ariaInvalid !== undefined && { "aria-invalid": ariaInvalid }), "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedByValue, spellCheck: spellCheck, "aria-owns": ariaOwns, "aria-expanded": ariaExpanded, "aria-controls": ariaControls, "aria-activedescendant": ariaActiveDescendant, ...(ariaAutocomplete !== undefined && {
                            "aria-autocomplete": ariaAutocomplete,
                        }), 
                        // Autocompletion & Limitation
                        autoComplete: autoComplete, autoFocus: autoFocus, maxLength: maxLength, minLength: minLength, 
                        // Specific characteristics
                        rows: rowsValue, className: styles$b["text-field__input"] })) : (jsxRuntimeExports.jsx("input", { 
                        // Identification & Reference
                        id: id, ref: inputRef, 
                        // Type & Value
                        role: role, type: inputType, value: value, placeholder: placeholder, 
                        // Event Handler
                        onChange: handleChange, onFocus: handleFocus, onBlur: onBlur, onKeyDown: onKeyDown, 
                        // Status & Accessibility
                        readOnly: readOnly, disabled: disabled, ...(ariaInvalid !== undefined && { "aria-invalid": ariaInvalid }), "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedByValue, spellCheck: spellCheck, "aria-owns": ariaOwns, "aria-expanded": ariaExpanded, "aria-controls": ariaControls, "aria-activedescendant": ariaActiveDescendant, ...(ariaAutocomplete !== undefined && {
                            "aria-autocomplete": ariaAutocomplete,
                        }), 
                        // Autocompletion & Limitation
                        autoComplete: autoComplete, autoFocus: autoFocus, maxLength: maxLength, minLength: minLength, min: min, max: max, 
                        // Specific characteristics
                        pattern: pattern, className: styles$b["text-field__input"] })), type === "password" && (jsxRuntimeExports.jsx(PasswordToggle, { isPasswordVisible: passwordVisible, onClick: togglePasswordVisibility, disabled: disabled || !value })), type === "number" && (jsxRuntimeExports.jsx(NumberSpinner, { value: value || "", onChange: (newValue) => {
                            if (onSpinnerChange) {
                                onSpinnerChange(newValue, id);
                            }
                            else if (onChange) {
                                onChange(newValue, id);
                            }
                        } })), suffix && (jsxRuntimeExports.jsx("div", { id: suffixId, className: styles$b["text-field__suffix"], children: suffix })), clearButton && (jsxRuntimeExports.jsx(ClearButton, { onClick: handleClearButtonClick, disabled: disabled || !value })), loading && (jsxRuntimeExports.jsx("div", { className: styles$b["text-field__loading-spinner"], children: jsxRuntimeExports.jsx(Spinner, { size: "small", accessibilityLabel: "Loading..." }) })), characterCounter && maxLength && (jsxRuntimeExports.jsx(CharacterCounter, { currentLength: (value || "").length, maxLength: maxLength, focus: focus })), jsxRuntimeExports.jsx("div", { className: styles$b["text-field__backdrop"] })] }), helpText && (jsxRuntimeExports.jsx("div", { id: helpTextId, className: styles$b["text-field__helpText"], children: helpText })), error && (jsxRuntimeExports.jsx("div", { className: styles$b["text-field__error"], children: jsxRuntimeExports.jsx(InlineError, { fieldID: errorId, message: error }) }))] }));
};

var styles$9 = {"checkbox":"x-checkbox","checkbox__input":"x-checkbox__input","checkbox--disabled":"x-checkbox--disabled","checkbox__control":"x-checkbox__control","checkbox__box":"x-checkbox__box","checkbox__backdrop":"x-checkbox__backdrop"};

const Checkbox = ({ id: idProp, ariaControls, ariaDescribedBy, label, checked, disabled, ariaInvalid, name, value, helpText, className = "", onChange, onFocus, onBlur, }) => {
    const uniqId = require$$0.useId();
    const id = idProp ?? uniqId;
    const helpTextId = `${id}-help`;
    const handleChange = (event) => {
        !disabled && onChange?.(event.currentTarget.checked, id);
    };
    // Create an array to collect multiple descriptive IDs
    const describedBy = [];
    if (helpText)
        describedBy.push(helpTextId);
    if (ariaDescribedBy)
        describedBy.push(ariaDescribedBy);
    // Combine all IDs into a string for aria-describedby
    const ariaDescribedByValue = describedBy.length > 0 ? describedBy.join(" ") : undefined;
    const ariaChecked = checked === "indeterminate" ? "mixed" : checked;
    const inputChecked = checked === "indeterminate" ? false : checked;
    const inputClassName = `${styles$9["checkbox__input"]}${checked === "indeterminate" ? " checkbox__input--indeterminate" : ""}`;
    const labelClasses = [
        styles$9["checkbox"],
        disabled && styles$9["checkbox--disabled"], // Hier die disabled Klasse hinzufügen
        className,
    ]
        .filter(Boolean)
        .join(" ");
    return (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs("label", { className: labelClasses, htmlFor: id, children: [jsxRuntimeExports.jsx("span", { className: styles$9["checkbox__control"], children: jsxRuntimeExports.jsxs("span", { className: styles$9["checkbox__box"], children: [jsxRuntimeExports.jsx("input", { id: id, name: name, type: "checkbox", role: "checkbox", "aria-checked": ariaChecked, "aria-invalid": ariaInvalid, value: value, checked: inputChecked, onChange: handleChange, onFocus: onFocus, onBlur: onBlur, disabled: disabled, "aria-controls": ariaControls, "aria-describedby": ariaDescribedByValue, className: inputClassName }), jsxRuntimeExports.jsx("span", { className: styles$9["checkbox__backdrop"] }), jsxRuntimeExports.jsx(Icon, { source: checked === "indeterminate" ? "ic-HorizontalLine" : "", size: 12 })] }) }), label && jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: label })] }), helpText && (jsxRuntimeExports.jsx(Text, { id: helpTextId, as: "p", tone: "subdued", children: helpText }))] }));
};

var styles$8 = {"radio-button":"x-radio-button","radio-button__input":"x-radio-button__input","radio-button--disabled":"x-radio-button--disabled","radio-button__control":"x-radio-button__control","radio-button__box":"x-radio-button__box","radio-button__circle":"x-radio-button__circle","radio-button__backdrop":"x-radio-button__backdrop"};

const RadioButton = ({ id: idProp, ariaDescribedBy, label, checked, disabled, name, value, helpText, onChange, onFocus, onBlur, }) => {
    const uniqId = require$$0.useId();
    const id = idProp ?? uniqId;
    const helpTextId = `${id}-help`;
    const handleChange = (event) => {
        onChange?.(event.currentTarget.checked, id);
    };
    // Create an array to collect multiple descriptive IDs
    const describedBy = [];
    if (helpText)
        describedBy.push(helpTextId);
    if (ariaDescribedBy)
        describedBy.push(ariaDescribedBy);
    // Combine all IDs into a string for aria-describedby
    const ariaDescribedByValue = describedBy.length > 0 ? describedBy.join(" ") : undefined;
    const labelClasses = [
        styles$8["radio-button"],
        disabled && styles$8["radio-button--disabled"],
    ]
        .filter(Boolean)
        .join(" ");
    return (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs("label", { className: labelClasses, htmlFor: id, children: [jsxRuntimeExports.jsx("span", { className: styles$8["radio-button__control"], children: jsxRuntimeExports.jsxs("span", { className: styles$8["radio-button__box"], children: [jsxRuntimeExports.jsx("input", { id: id, name: name, type: "radio", role: "radio", "aria-describedby": ariaDescribedByValue, value: value, checked: checked, disabled: disabled, onChange: handleChange, onFocus: onFocus, onBlur: onBlur, className: styles$8["radio-button__input"] }), jsxRuntimeExports.jsx("span", { className: styles$8["radio-button__backdrop"] }), jsxRuntimeExports.jsx("span", { className: styles$8["radio-button__circle"] })] }) }), label && jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: label })] }), helpText && (jsxRuntimeExports.jsx(Text, { id: helpTextId, as: "p", tone: "subdued", children: helpText }))] }));
};

const PortalProviderContext = require$$0.createContext(null);
const PortalProvider = ({ children }) => {
    const [triggers, setTriggers] = require$$0.useState({});
    const [elementRefs, setElementRefs] = require$$0.useState({});
    const [portals, setPortals] = require$$0.useState({});
    const openTimeouts = require$$0.useRef({});
    const closeTimeouts = require$$0.useRef({});
    const [currentStyles, setCurrentStylesState] = require$$0.useState({});
    const [currentPosition, setCurrentPositionState] = require$$0.useState({});
    const createPortalElement = (id) => {
        const portalElement = document.createElement("div");
        portalElement.setAttribute("data-portal-id", id);
        document.getElementById("portal")?.appendChild(portalElement);
        return portalElement;
    };
    const removePortalElement = (id) => {
        const portalElement = document.querySelector(`[data-portal-id="${id}"]`);
        if (portalElement) {
            document.getElementById("portal")?.removeChild(portalElement);
        }
    };
    const getPortalElement = (id) => {
        return document.querySelector(`[data-portal-id="${id}"]`);
    };
    const openPortalElement = (id) => {
        //  console.log(`Open portalElement ${id}`);
        setPortals((prev) => ({ ...prev, [id]: true }));
    };
    const closePortalElement = (id) => {
        //  console.log(`Close portalElement ${id}`);
        setPortals((prev) => ({ ...prev, [id]: false }));
    };
    const setCurrentPosition = (id, position) => {
        //  console.log(`Set currentPosition to ${position} for ${id}`);
        setCurrentPositionState((prev) => ({ ...prev, [id]: position }));
    };
    const setCurrentStyles = (id, currentStyles) => {
        /*  console.log(
          `Setting PortalElementStyles to ${JSON.stringify(
            currentStyles
          )} for ${id}`
        ); */
        setCurrentStylesState((prev) => ({ ...prev, [id]: currentStyles }));
    };
    const registerTrigger = (id, ref, type) => {
        //  console.log(`Register trigger for ${id} with type ${type}`);
        setTriggers((prev) => ({ ...prev, [id]: { ref, type } }));
    };
    const unregisterTrigger = (id) => {
        //  console.log(`Deregister trigger for ${id}`);
        setTriggers((prev) => {
            const newTriggers = { ...prev };
            delete newTriggers[id];
            return newTriggers;
        });
    };
    const registerElement = (id, ref) => {
        //  console.log(`Register elementRef for ${id}`);
        setElementRefs((prev) => ({ ...prev, [id]: ref }));
        createPortalElement(id);
    };
    const unregisterElement = (id) => {
        //  console.log(`Deregister elementRef for ${id}`);
        setElementRefs((prev) => {
            const newRefs = { ...prev };
            delete newRefs[id];
            return newRefs;
        });
        removePortalElement(id);
    };
    const startOpenTimeout = require$$0.useCallback((id, delay) => {
        cancelOpenTimeout(id);
        const timeout = setTimeout(() => openPortalElement(id), delay);
        openTimeouts.current[id] = timeout;
    }, [openPortalElement]);
    const cancelOpenTimeout = require$$0.useCallback((id) => {
        const timeout = openTimeouts.current[id];
        if (timeout) {
            clearTimeout(timeout);
            delete openTimeouts.current[id];
        }
    }, []);
    const startCloseTimeout = require$$0.useCallback((id, delay) => {
        cancelCloseTimeout(id);
        const timeout = setTimeout(() => closePortalElement(id), delay);
        closeTimeouts.current[id] = timeout;
    }, [closePortalElement]);
    const cancelCloseTimeout = require$$0.useCallback((id) => {
        const timeout = closeTimeouts.current[id];
        if (timeout) {
            clearTimeout(timeout);
            delete closeTimeouts.current[id];
        }
    }, []);
    return (jsxRuntimeExports.jsx(PortalProviderContext.Provider, { value: {
            triggers,
            elementRefs,
            registerTrigger,
            unregisterTrigger,
            registerElement,
            unregisterElement,
            portals,
            getPortalElement,
            openPortalElement,
            closePortalElement,
            currentPosition,
            setCurrentPosition,
            currentStyles,
            setCurrentStyles,
            startOpenTimeout,
            cancelOpenTimeout,
            startCloseTimeout,
            cancelCloseTimeout,
        }, children: children }));
};
const usePortalProvider = () => {
    const context = require$$0.useContext(PortalProviderContext);
    if (!context) {
        throw new Error("usePortalManager must be used within a PortalManagerProvider");
    }
    return context;
};

const FocusTrap = ({ active, children }) => {
    const trapRef = require$$0.useRef(null);
    const previousActiveElement = require$$0.useRef(null);
    require$$0.useEffect(() => {
        if (!trapRef.current || !active) {
            if (previousActiveElement.current) {
                previousActiveElement.current.focus();
                previousActiveElement.current = null;
            }
            return;
        }
        previousActiveElement.current = document.activeElement;
        const focusableElements = Array.from(trapRef.current.querySelectorAll('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'));
        if (focusableElements.length === 0)
            return;
        // Prüfe ob bereits ein Element mit autoFocus fokussiert ist
        const hasAutoFocusedElement = focusableElements.some((el) => el.hasAttribute("autofocus") || el === document.activeElement);
        // Nur fokussieren wenn kein Element bereits fokussiert ist
        if (!hasAutoFocusedElement) {
            focusableElements[0]?.focus();
        }
        const handleKeyDown = (event) => {
            if (event.key === "Tab") {
                const { shiftKey } = event;
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                const currentElement = document.activeElement;
                if (!trapRef.current?.contains(currentElement)) {
                    event.preventDefault();
                    if (shiftKey) {
                        lastElement?.focus();
                    }
                    else {
                        firstElement?.focus();
                    }
                    return;
                }
                if (shiftKey && currentElement === firstElement) {
                    event.preventDefault();
                    lastElement?.focus();
                }
                else if (!shiftKey && currentElement === lastElement) {
                    event.preventDefault();
                    firstElement?.focus();
                }
            }
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [active]);
    return jsxRuntimeExports.jsx("div", { ref: trapRef, children: children });
};

var styles$7 = {"portal-element":"x-portal-element"};

const PortalElement = ({ id, children, isFixed = true, transitionClassName, // "opacity-transition" or "none"
timeout = 0, // 160
hasCurtain = false, disableScroll = false, closeOnOutsideClick = true, closeTimeout = 0, // 300
onClose, }) => {
    if (!id) {
        return null;
    }
    const { portals, currentStyles, registerElement, unregisterElement, getPortalElement, triggers, elementRefs, startCloseTimeout, cancelCloseTimeout, closePortalElement, } = usePortalProvider();
    const elementRef = require$$0.useRef(null);
    require$$0.useEffect(() => {
        registerElement(id, elementRef);
        return () => unregisterElement(id);
    }, [id]);
    const isOpen = portals[id] || false;
    const [isTransitionedIn, setIsTransitionedIn] = require$$0.useState(false);
    // close when click outside
    const handleClickOutside = require$$0.useCallback((event) => {
        const tooltip = elementRef.current;
        const trigger = triggers[id]?.ref.current;
        // ignore clicks on tooltip and trigger
        if ((tooltip && tooltip.contains(event.target)) ||
            (trigger && trigger.contains(event.target)))
            return;
        if (closeOnOutsideClick) {
            closePortalElement(id);
            onClose?.();
        }
    }, [id, elementRefs, triggers, onClose]);
    // close element with ESC key
    const handleKeyDown = require$$0.useCallback((event) => {
        if (event.key === "Escape") {
            closePortalElement(id);
            onClose?.();
            document.activeElement?.blur();
        }
    }, [id, onClose]);
    // add scroll lock
    require$$0.useEffect(() => {
        if (isOpen) {
            if (disableScroll) {
                document.body.classList.add("overflow-hidden");
            }
            if (closeOnOutsideClick) {
                setTimeout(() => document.addEventListener("mousedown", handleClickOutside), 0);
            }
            document.addEventListener("keydown", handleKeyDown);
        }
        return () => {
            if (disableScroll) {
                document.body.classList.remove("overflow-hidden");
            }
            if (closeOnOutsideClick) {
                document.removeEventListener("mousedown", handleClickOutside);
            }
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);
    // add curtain class to body
    require$$0.useEffect(() => {
        if (isOpen && hasCurtain) {
            document.body.classList.add("portal--hasCurtain");
        }
        else {
            document.body.classList.remove("portal--hasCurtain");
        }
    }, [isOpen, hasCurtain]);
    const portalElement = (jsxRuntimeExports.jsx(reactTransitionGroup.CSSTransition, { in: isOpen, timeout: timeout, classNames: transitionClassName, unmountOnExit: true, nodeRef: elementRef, onEntered: () => setIsTransitionedIn(true), onExited: () => setIsTransitionedIn(false), children: jsxRuntimeExports.jsx(FocusTrap, { active: isTransitionedIn, children: jsxRuntimeExports.jsx("div", { ref: elementRef, style: {
                    position: isFixed ? "fixed" : "absolute",
                    ...currentStyles[id],
                }, className: styles$7["portal-element"], onMouseEnter: triggers[id]?.type === "hover"
                    ? () => {
                        cancelCloseTimeout(id);
                    }
                    : undefined, onMouseLeave: triggers[id]?.type === "hover"
                    ? () => startCloseTimeout(id, closeTimeout)
                    : undefined, children: children }) }) }));
    const portalElementContainer = getPortalElement(id);
    if (!portalElementContainer) {
        return null;
    }
    return ReactDOM.createPortal(portalElement, portalElementContainer);
};

// src/components/PortalProvider/PortalElementPositioning.ts
const calculatePortalElementPositioning = (triggerRef, elementRef, currentPosition, isFixed, setElementStyles, setCurrentPosition, id) => {
    if (!triggerRef.current || !elementRef.current)
        return;
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const elementHeight = elementRef.current.offsetHeight ||
        elementRef.current.getBoundingClientRect().height;
    const elementWidth = elementRef.current.offsetWidth ||
        elementRef.current.getBoundingClientRect().width;
    // ignore scroll when element isFixed
    const scrollY = isFixed ? 0 : window.scrollY;
    const scrollX = isFixed ? 0 : window.scrollX;
    let top = 0;
    let left = 0;
    if (currentPosition === "center") {
        top = (window.innerHeight - elementHeight) / 2 + scrollY;
        left = (window.innerWidth - elementWidth) / 2 + scrollX;
        setElementStyles(id, { top, left });
        return;
    }
    const isNearTop = triggerRect.top < window.innerHeight / 2;
    const isNearLeft = triggerRect.left < window.innerWidth / 2;
    const [positionBase, positionSuffix] = currentPosition.split("-");
    let newPosition = currentPosition;
    if (positionBase === "top" || positionBase === "bottom") {
        newPosition = isNearTop
            ? `bottom${positionSuffix ? `-${positionSuffix}` : ""}`
            : `top${positionSuffix ? `-${positionSuffix}` : ""}`;
    }
    else if (positionBase === "left" || positionBase === "right") {
        newPosition = isNearLeft
            ? `right${positionSuffix ? `-${positionSuffix}` : ""}`
            : `left${positionSuffix ? `-${positionSuffix}` : ""}`;
    }
    setCurrentPosition(id, newPosition);
    const positionMap = {
        top: {
            top: triggerRect.top - elementHeight + scrollY,
            left: Math.max(0, Math.min(window.innerWidth - elementWidth, triggerRect.left + (triggerRect.width - elementWidth) / 2 + scrollX)),
        },
        bottom: {
            top: triggerRect.bottom + scrollY,
            left: Math.max(0, Math.min(window.innerWidth - elementWidth, triggerRect.left + (triggerRect.width - elementWidth) / 2 + scrollX)),
        },
        left: {
            top: triggerRect.top + (triggerRect.height - elementHeight) / 2 + scrollY,
            left: Math.max(0, triggerRect.left - elementWidth + scrollX),
        },
        right: {
            top: triggerRect.top + (triggerRect.height - elementHeight) / 2 + scrollY,
            left: Math.min(window.innerWidth - elementWidth, triggerRect.right + scrollX),
        },
        "top-start": {
            top: triggerRect.top - elementHeight + scrollY,
            left: Math.max(0, Math.min(window.innerWidth - elementWidth, triggerRect.left + scrollX)),
        },
        "top-end": {
            top: triggerRect.top - elementHeight + scrollY,
            left: Math.max(0, Math.min(window.innerWidth - elementWidth, triggerRect.right - elementWidth + scrollX)),
        },
        "bottom-start": {
            top: triggerRect.bottom + scrollY,
            left: Math.max(0, Math.min(window.innerWidth - elementWidth, triggerRect.left + scrollX)),
        },
        "bottom-end": {
            top: triggerRect.bottom + scrollY,
            left: Math.max(0, Math.min(window.innerWidth - elementWidth, triggerRect.right - elementWidth + scrollX)),
        },
        "left-start": {
            top: triggerRect.top + scrollY,
            left: Math.max(0, triggerRect.left - elementWidth + scrollX),
        },
        "left-end": {
            top: triggerRect.bottom - elementHeight + scrollY,
            left: Math.max(0, triggerRect.left - elementWidth + scrollX),
        },
        "right-start": {
            top: triggerRect.top + scrollY,
            left: Math.min(window.innerWidth - elementWidth, triggerRect.right + scrollX),
        },
        "right-end": {
            top: triggerRect.bottom - elementHeight + scrollY,
            left: Math.min(window.innerWidth - elementWidth, triggerRect.right + scrollX),
        },
    };
    const newPositionStyles = positionMap[newPosition];
    if (newPositionStyles) {
        setElementStyles(id, newPositionStyles);
    }
};

// src/components/PortalProvider/PortalTrigger.tsx
const PortalTrigger = ({ id, triggerType = "click", children, closeOnOpenId, position = "top", isFixed = true, manualPosition, openTimeout = 0, // 300
closeTimeout = 0, // 300
onOpen, }) => {
    const { openPortalElement, closePortalElement, portals, setCurrentStyles, setCurrentPosition, triggers, elementRefs, startOpenTimeout, cancelOpenTimeout, startCloseTimeout, cancelCloseTimeout, registerTrigger, unregisterTrigger, } = usePortalProvider();
    const triggerRef = require$$0.useRef(null);
    const isOpen = portals[id] || false;
    require$$0.useEffect(() => {
        registerTrigger(id, triggerRef, triggerType);
        return () => {
            unregisterTrigger(id);
        };
    }, [id, triggerType]);
    const handleOpenTooltip = () => {
        if (isOpen && triggerType === "hover") {
            return; // Tooltip is already open, do nothing
        }
        // check if closeOnOpenId is provided to close other portals
        if (closeOnOpenId) {
            // if closeOnOpenId is an array, close all portals with the specified IDs
            if (Array.isArray(closeOnOpenId)) {
                closeOnOpenId.forEach((tooltipId) => closePortalElement(tooltipId));
            }
            // if closeOnOpenId is "all", close all open portals except the current one
            else if (closeOnOpenId === "all") {
                Object.keys(portals).forEach((tooltipId) => {
                    if (tooltipId !== id) {
                        closePortalElement(tooltipId);
                    }
                });
            }
            // If closeOnOpenId is a single string, close the specified tooltip
            else {
                closePortalElement(closeOnOpenId);
            }
        }
        // default toggle behavior: close if open, open if closed
        if (isOpen) {
            closePortalElement(id);
        }
        else {
            openPortalElement(id);
            // Call onOpen callback wenn provided
            if (onOpen) {
                onOpen();
            }
            // set manual position if provided
            if (manualPosition) {
                setCurrentStyles(id, manualPosition);
            }
            else {
                // calculate position dynamically if manual position is not set
                requestAnimationFrame(() => {
                    const trigger = triggers[id]?.ref.current;
                    const tooltip = elementRefs[id]?.current;
                    if (trigger && tooltip) {
                        calculatePortalElementPositioning({ current: trigger }, { current: tooltip }, position, isFixed, setCurrentStyles, setCurrentPosition, id);
                    }
                });
            }
        }
    };
    require$$0.useEffect(() => {
        if (!isOpen) {
            if (triggerRef.current) {
                // set focus back to the trigger when the element closes
                triggerRef.current.focus();
                triggerRef.current.blur();
            }
            return;
        }
        else {
            // close element when trigger cannot be observed
            const observer = new IntersectionObserver(([entry]) => {
                if (!entry?.isIntersecting)
                    closePortalElement(id);
            }, { root: null, threshold: 0.1 });
            if (triggerRef.current) {
                observer.observe(triggerRef.current);
            }
            return () => {
                observer.disconnect();
            };
        }
    }, [isOpen]);
    // update position when element is open and uses no manual position
    require$$0.useEffect(() => {
        if (!isOpen || manualPosition)
            return;
        const updatePosition = () => {
            const trigger = triggers[id]?.ref.current;
            const tooltip = elementRefs[id]?.current;
            if (trigger && tooltip) {
                calculatePortalElementPositioning({ current: trigger }, { current: tooltip }, position, isFixed, setCurrentStyles, setCurrentPosition, id);
            }
        };
        updatePosition();
        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition);
        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition);
        };
    }, [isOpen]);
    // merge the props into a single object
    const triggerProps = {
        ref: triggerRef,
        onFocus: () => {
            if (triggerType === "hover") {
                cancelOpenTimeout(id);
                cancelCloseTimeout(id);
                startOpenTimeout(id, openTimeout);
            }
        },
        onBlur: () => {
            if (triggerType === "hover") {
                cancelOpenTimeout(id);
                startCloseTimeout(id, closeTimeout);
            }
        },
    };
    // conditionally add click and hover event handlers
    if (triggerType === "click") {
        triggerProps.onClick = handleOpenTooltip;
    }
    else if (triggerType === "hover") {
        triggerProps.onMouseEnter = () => {
            cancelOpenTimeout(id);
            cancelCloseTimeout(id);
            startOpenTimeout(id, openTimeout);
        };
        triggerProps.onMouseLeave = () => {
            cancelOpenTimeout(id);
            startCloseTimeout(id, closeTimeout);
        };
    }
    // check if children is a valid element before cloning
    if (!require$$0.isValidElement(children)) {
        console.error("PortalTrigger: 'children' must be a valid React element.");
        return null;
    }
    return require$$0.cloneElement(children, triggerProps);
};

var styles$6 = {"tag":"x-tag","tag--segmented":"x-tag--segmented","tag--disabled":"x-tag--disabled","tag--linkable":"x-tag--linkable","tag--interactive":"x-tag--interactive","tag__remove-button":"x-tag__remove-button","tag--sizeLarge":"x-tag--sizeLarge","tag--removable":"x-tag--removable"};

const Tag = (props) => {
    const { children, disabled, accessibilityLabel, size } = props;
    const isRemovable = "onRemove" in props && !!props.onRemove;
    const isLink = "url" in props && !!props.url;
    const isRemovableLink = isRemovable && isLink;
    const isClickable = "onClick" in props && !!props.onClick;
    const isLarge = size === "large";
    const commonClasses = [
        styles$6.tag,
        isClickable && styles$6["tag--interactive"],
        (isLink || isRemovableLink) && styles$6["tag--linkable"],
        isRemovable && styles$6["tag--segmented"],
        disabled && styles$6["tag--disabled"],
        isLarge && styles$6["tag--sizeLarge"],
        isRemovableLink && styles$6["tag--removable"],
    ]
        .filter(Boolean)
        .join(" ");
    const content = (jsxRuntimeExports.jsx(Text, { as: "span", variant: "bodySm", truncate: true, children: children }));
    // Fall: Tag mit Link- UND Entfern-Funktion
    if (isRemovableLink) {
        return (jsxRuntimeExports.jsxs("a", { href: props.url, className: commonClasses, "aria-disabled": disabled, "aria-label": accessibilityLabel, children: [content, jsxRuntimeExports.jsx("button", { type: "button", onClick: props.onRemove, className: styles$6["tag__remove-button"], disabled: disabled, "aria-label": accessibilityLabel || `Remove ${children}`, children: jsxRuntimeExports.jsx(Icon, { source: "ic-Cross", size: 14 }) })] }));
    }
    // Fall: Tag mit Link-Funktion (ohne Entfernen)
    if (isLink) {
        return (jsxRuntimeExports.jsx("a", { href: props.url, className: commonClasses, "aria-disabled": disabled, "aria-label": accessibilityLabel, children: content }));
    }
    // Fall: Tag mit Klick-Funktion
    if (isClickable) {
        return (jsxRuntimeExports.jsx("button", { type: "button", onClick: props.onClick, className: commonClasses, disabled: disabled, "aria-label": accessibilityLabel, children: content }));
    }
    // Fall: Tag mit Entfern-Funktion
    if (isRemovable) {
        return (jsxRuntimeExports.jsxs("span", { className: commonClasses, "aria-label": accessibilityLabel, children: [content, jsxRuntimeExports.jsx("div", { className: styles$6.tag__overlay }), jsxRuntimeExports.jsx("button", { type: "button", onClick: props.onRemove, className: styles$6["tag__remove-button"], disabled: disabled, "aria-label": accessibilityLabel || `Remove ${children}`, children: jsxRuntimeExports.jsx(Icon, { source: "ic-Cross", size: 14 }) })] }));
    }
    // Standard-Fall: Nicht-interaktiver Tag
    return (jsxRuntimeExports.jsx("span", { className: commonClasses, "aria-label": accessibilityLabel, children: content }));
};

var styles$5 = {"badge":"x-badge","badge--tone-info":"x-badge--tone-info","badge--tone-success":"x-badge--tone-success","badge--tone-attention":"x-badge--tone-attention","badge--tone-warning":"x-badge--tone-warning","badge--tone-critical":"x-badge--tone-critical"};

const Badge = ({ children, tone, progress, icon, toneAndProgressLabelOverride, }) => {
    const badgeClass = classNames(styles$5.badge, // Grundlegende Klasse
    styles$5[`badge--tone-${tone}`] // Bedingte Tönung
    );
    const toneLabels = {
        info: "Info",
        success: "Success",
        attention: "Attention",
        warning: "Warning",
        critical: "Critical",
    };
    const progressIcons = {
        incomplete: "ic-Incomplete",
        partiallyComplete: "ic-PartiallyComplete",
        complete: "ic-Complete",
    };
    const progressLabels = {
        incomplete: "Incomplete",
        partiallyComplete: "Partially complete",
        complete: "Complete",
    };
    const accessibleLabel = toneAndProgressLabelOverride ||
        (progress && progressLabels[progress]) ||
        toneLabels[tone];
    const renderAccessibleLabel = (jsxRuntimeExports.jsx("span", { className: "sr-only", children: accessibleLabel }));
    let renderedIcon = null;
    if (icon) {
        // Rendere das Icon-Prop, wenn es existiert.
        renderedIcon = icon;
    }
    else if (progress) {
        // Rendere das Progress-Icon nur, wenn 'progress' einen gültigen Wert hat.
        const progressIconSource = progressIcons[progress];
        if (progressIconSource) {
            renderedIcon = jsxRuntimeExports.jsx(Icon, { source: progressIconSource, size: 12 });
        }
    }
    return (jsxRuntimeExports.jsxs("div", { className: badgeClass, children: [renderAccessibleLabel, renderedIcon, jsxRuntimeExports.jsx(Text, { as: "span", variant: "bodySm", children: children })] }));
};

var styles$4 = {"tabs__tab-list":"x-tabs__tab-list","tabs__tab":"x-tabs__tab","tabs__tab--hasActions":"x-tabs__tab--hasActions","tabs__tab--selected":"x-tabs__tab--selected","tabs__tab--disabled":"x-tabs__tab--disabled","tabs__tab-list--measurer":"x-tabs__tab-list--measurer","tabs__modal":"x-tabs__modal","tabs__modal-header":"x-tabs__modal-header","tabs__modal-content":"x-tabs__modal-content","tabs__modal-actions":"x-tabs__modal-actions","tabs__actions-menu":"x-tabs__actions-menu","tabs__actions-wrapper":"x-tabs__actions-wrapper","tabs__actions-box":"x-tabs__actions-box","tabs__actions-buttons":"x-tabs__actions-buttons","tabs__more-views":"x-tabs__more-views","tabs__more-views-wrapper":"x-tabs__more-views-wrapper","tabs__more-views-button":"x-tabs__more-views-button"};

const actionConfigs = {
    rename: {
        label: "Rename",
        inputLabel: "Rename view",
        placeholder: "New name",
    },
    duplicate: {
        label: "Duplicate",
        inputLabel: "Duplicate view",
        placeholder: "New view name",
    },
    delete: {
        icon: "ic-Delete",
        label: "Delete",
        tone: "critical",
    },
};
const TabActions = ({ actions, tabContent, onClose, tabIndex, onDeleteRequest, deleteViewPortalId, }) => {
    const [mode, setMode] = require$$0.useState("default");
    const [renameValue, setRenameValue] = require$$0.useState("");
    const [duplicateValue, setDuplicateValue] = require$$0.useState("");
    const findAction = require$$0.useCallback((type) => actions.find((action) => action.type === type), [actions]);
    const handleAction = require$$0.useCallback(async (type, value = "") => {
        const action = findAction(type);
        if (action?.onPrimaryAction) {
            const success = await action.onPrimaryAction(value);
            if (success) {
                setMode("default");
                onClose();
                return true;
            }
            return false;
        }
        return false;
    }, [findAction, onClose]);
    const handleCancel = require$$0.useCallback(() => {
        onClose();
        setTimeout(() => setMode("default"), 0);
    }, [onClose]);
    const renderInputForm = (type, value, setValue, onSubmit) => {
        const config = actionConfigs[type];
        return (jsxRuntimeExports.jsx(FocusTrap, { active: true, children: jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__actions-box"], children: [jsxRuntimeExports.jsx(TextField, { label: config.inputLabel, value: value, onChange: setValue, placeholder: config.placeholder, autoFocus: true, onKeyDown: (e) => {
                            if (e?.key === "Enter") {
                                onSubmit(value);
                            }
                            else if (e?.key === "Escape") {
                                handleCancel();
                            }
                        } }), jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__actions-buttons"], children: [jsxRuntimeExports.jsx(Button, { variant: "tertiary", onClick: handleCancel, children: "Cancel" }), jsxRuntimeExports.jsx(Button, { variant: "plain", onClick: () => onSubmit(value), disabled: !value.trim(), children: config.label })] })] }) }));
    };
    if (mode === "renaming") {
        return renderInputForm("rename", renameValue, setRenameValue, (value) => handleAction("rename", value));
    }
    if (mode === "duplicating") {
        return renderInputForm("duplicate", duplicateValue, setDuplicateValue, (value) => handleAction("duplicate", value));
    }
    return (jsxRuntimeExports.jsx("div", { className: styles$4["tabs__actions-wrapper"], children: actions.map((action, index) => {
            const config = actionConfigs[action.type];
            if (action.type === "delete") {
                return (jsxRuntimeExports.jsx(PortalTrigger, { id: deleteViewPortalId, triggerType: "click", onOpen: () => onDeleteRequest(tabIndex), closeOnOpenId: "all", children: jsxRuntimeExports.jsx(Button, { role: "menuitem", variant: "tertiary", tone: config.tone, icon: config.icon, children: config.label }) }, index));
            }
            return (jsxRuntimeExports.jsx(Button, { role: "menuitem", variant: "tertiary", tone: config.tone, icon: config.icon, onClick: () => {
                    switch (action.type) {
                        case "rename":
                            setRenameValue(String(tabContent));
                            setMode("renaming");
                            break;
                        case "duplicate":
                            setDuplicateValue(`${tabContent} copy`);
                            setMode("duplicating");
                            break;
                        default:
                            action.onAction?.();
                            onClose();
                    }
                }, children: config.label }, index));
        }) }));
};

const tabLayoutReducer = (state, action) => {
    switch (action.type) {
        case "SET_VISIBLE_TABS":
            return { ...state, visibleTabs: action.payload };
        case "SET_HIDDEN_TABS":
            return { ...state, hiddenTabs: action.payload };
        case "SET_TAB_WIDTHS":
            return { ...state, tabWidths: action.payload };
        case "SET_TAB_PRIORITIES":
            return { ...state, tabPriorities: action.payload };
        case "UPDATE_TAB_PRIORITY":
            const newPriorities = [...state.tabPriorities];
            const maxPriority = Math.max(...newPriorities, 0);
            newPriorities[action.index] = maxPriority + 1;
            return { ...state, tabPriorities: newPriorities };
        case "RESET_PRIORITIES":
            return {
                ...state,
                tabPriorities: Array.from({ length: action.tabCount }, (_, i) => i),
            };
        case "REMOVE_TAB_PRIORITY":
            const updatedPriorities = [...state.tabPriorities];
            updatedPriorities.splice(action.index, 1);
            return { ...state, tabPriorities: updatedPriorities };
        default:
            return state;
    }
};
const useTabLayout = (tabs, canCreateNewView) => {
    const [state, dispatch] = require$$0.useReducer(tabLayoutReducer, {
        visibleTabs: [],
        hiddenTabs: [],
        tabWidths: [],
        tabPriorities: [],
    });
    const containerRef = require$$0.useRef(null);
    const measurerRef = require$$0.useRef(null);
    const measureTabWidths = require$$0.useCallback(() => {
        if (!measurerRef.current)
            return;
        const tabElements = measurerRef.current.querySelectorAll("[data-measuring-tab]");
        const widths = Array.from(tabElements).map((el) => el.getBoundingClientRect().width);
        dispatch({ type: "SET_TAB_WIDTHS", payload: widths });
    }, []);
    const calculateVisibleTabs = require$$0.useCallback(() => {
        if (!containerRef.current ||
            state.tabWidths.length === 0 ||
            state.tabWidths.length !== tabs.length) {
            const allTabs = tabs.map((_, index) => index);
            dispatch({ type: "SET_VISIBLE_TABS", payload: allTabs });
            dispatch({ type: "SET_HIDDEN_TABS", payload: [] });
            return;
        }
        const containerWidth = containerRef.current.offsetWidth;
        const moreButtonWidth = 120;
        const createButtonWidth = canCreateNewView ? 32 : 0;
        const availableWidth = containerWidth - moreButtonWidth - createButtonWidth;
        const sortableTabs = tabs
            .map((_, index) => index)
            .filter((index) => index !== 0);
        const sortedTabs = [...sortableTabs].sort((a, b) => state.tabPriorities[b] - state.tabPriorities[a]);
        let totalWidth = state.tabWidths[0] || 0;
        const newVisibleTabs = [0];
        const newHiddenTabs = [];
        for (const index of sortedTabs) {
            const tabWidth = state.tabWidths[index];
            if (totalWidth + tabWidth <= availableWidth) {
                totalWidth += tabWidth;
                newVisibleTabs.push(index);
            }
            else {
                newHiddenTabs.push(index);
            }
        }
        newVisibleTabs.sort((a, b) => a - b);
        newHiddenTabs.sort((a, b) => a - b);
        dispatch({ type: "SET_VISIBLE_TABS", payload: newVisibleTabs });
        dispatch({ type: "SET_HIDDEN_TABS", payload: newHiddenTabs });
    }, [tabs, state.tabWidths, state.tabPriorities, canCreateNewView]);
    return {
        state,
        dispatch,
        containerRef,
        measurerRef,
        measureTabWidths,
        calculateVisibleTabs,
    };
};
const Tabs = ({ tabs, children, selected, disabled = false, onSelect, canCreateNewView = false, onCreateNewView, saveAsNewViewPortalId, }) => {
    const { portals, closePortalElement } = usePortalProvider();
    const { state: { visibleTabs, hiddenTabs, tabPriorities }, dispatch, containerRef, measurerRef, measureTabWidths, calculateVisibleTabs, } = useTabLayout(tabs, canCreateNewView);
    const moreViewsPortalId = require$$0.useId();
    const isMoreViewsOpen = portals[moreViewsPortalId] || false;
    const [newViewName, setNewViewName] = require$$0.useState("");
    const [viewNameError, setViewNameError] = require$$0.useState(null);
    const [tabToDelete, setTabToDelete] = require$$0.useState(null);
    const createViewPortalId = require$$0.useId();
    const isCreateModalOpen = portals[createViewPortalId] || false;
    const deleteViewPortalId = require$$0.useId();
    const existingViewNames = require$$0.useMemo(() => tabs.map((tab) => typeof tab.content === "string" ? tab.content : String(tab.content)), [tabs]);
    // Resize Observer und Effekte
    require$$0.useEffect(() => {
        calculateVisibleTabs();
        if (!containerRef.current) {
            return;
        }
        const resizeObserver = new ResizeObserver(calculateVisibleTabs);
        resizeObserver.observe(containerRef.current);
        return () => resizeObserver.disconnect();
    }, [calculateVisibleTabs]);
    require$$0.useEffect(() => {
        const timeout = setTimeout(measureTabWidths, 0);
        return () => clearTimeout(timeout);
    }, [tabs, measureTabWidths]);
    require$$0.useEffect(() => {
        if (tabPriorities.length !== tabs.length) {
            dispatch({ type: "RESET_PRIORITIES", tabCount: tabs.length });
        }
    }, [tabs, tabPriorities.length, dispatch]);
    const handleTabClick = require$$0.useCallback((index) => {
        if (!disabled && onSelect) {
            onSelect(index);
            dispatch({ type: "UPDATE_TAB_PRIORITY", index });
        }
    }, [disabled, onSelect, dispatch]);
    const handleCreateNewView = async () => {
        if (onCreateNewView && newViewName.trim() && !viewNameError) {
            const success = await onCreateNewView(newViewName.trim());
            if (success) {
                setNewViewName("");
                setViewNameError(null);
                closePortalElement(createViewPortalId);
                if (saveAsNewViewPortalId) {
                    closePortalElement(saveAsNewViewPortalId);
                }
                const newIndex = tabs.length;
                dispatch({ type: "UPDATE_TAB_PRIORITY", index: newIndex });
            }
        }
    };
    const validateViewName = require$$0.useCallback((name) => {
        const trimmedName = name.trim();
        if (!trimmedName) {
            setViewNameError(null);
            return;
        }
        setViewNameError(existingViewNames.includes(trimmedName)
            ? "This view already exists."
            : null);
    }, [existingViewNames]);
    const handleViewNameChange = require$$0.useCallback((name) => {
        const value = name || "";
        setNewViewName(value);
        validateViewName(value);
    }, [validateViewName]);
    require$$0.useEffect(() => {
        if (portals[createViewPortalId]) {
            validateViewName(newViewName);
        }
    }, [portals[createViewPortalId], newViewName, validateViewName]);
    const handleDeleteRequest = require$$0.useCallback((tabIndex) => {
        setTabToDelete(tabIndex);
    }, []);
    const handleDeleteConfirm = require$$0.useCallback(async () => {
        if (tabToDelete !== null) {
            const tab = tabs.find((t) => t.index === tabToDelete);
            const deleteAction = tab?.actions?.find((action) => action.type === "delete");
            if (deleteAction?.onPrimaryAction) {
                const success = await deleteAction.onPrimaryAction("");
                if (success) {
                    setTabToDelete(null);
                    closePortalElement(deleteViewPortalId);
                    dispatch({ type: "REMOVE_TAB_PRIORITY", index: tabToDelete });
                }
            }
        }
    }, [tabToDelete, tabs, closePortalElement, dispatch]);
    const tabToDeleteName = require$$0.useMemo(() => tabToDelete !== null
        ? tabs.find((t) => t.index === tabToDelete)?.content
        : null, [tabToDelete, tabs]);
    const isInitialRender = require$$0.useRef(true);
    require$$0.useEffect(() => {
        if (isInitialRender.current) {
            isInitialRender.current = false;
            return;
        }
        if (containerRef.current) {
            const selectedTab = containerRef.current.querySelector('[aria-selected="true"]');
            if (selectedTab instanceof HTMLElement) {
                selectedTab.focus();
            }
        }
    }, [selected]);
    const handleKeyDown = (event) => {
        if (disabled)
            return;
        let nextIndex = selected;
        switch (event.key) {
            case "ArrowLeft":
                event.preventDefault();
                nextIndex =
                    visibleTabs[(visibleTabs.indexOf(selected) - 1 + visibleTabs.length) %
                        visibleTabs.length] ?? selected;
                break;
            case "ArrowRight":
                event.preventDefault();
                nextIndex =
                    visibleTabs[(visibleTabs.indexOf(selected) + 1) % visibleTabs.length] ?? selected;
                break;
            case "Home":
                event.preventDefault();
                nextIndex = visibleTabs[0];
                break;
            case "End":
                event.preventDefault();
                nextIndex = visibleTabs[visibleTabs.length - 1]; // Non-null assertion
                break;
            default:
                return;
        }
        if (onSelect && nextIndex !== selected) {
            onSelect(nextIndex);
        }
    };
    const selectedContent = require$$0.Children.toArray(children)[selected];
    return (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("div", { ref: measurerRef, className: styles$4["tabs__tab-list--measurer"], "aria-hidden": "true", children: tabs.map((tab, index) => (jsxRuntimeExports.jsxs("button", { "data-measuring-tab": "true", className: classNames(styles$4["tabs__tab"], selected === index && styles$4["tabs__tab--selected"], disabled && styles$4["tabs__tab--disabled"]), children: [tab.content, !tab.isLocked && selected === index && (jsxRuntimeExports.jsx(Icon, { source: "ic-ChevronDown", size: 20, className: styles$4["tabs__tab-chevron"] }))] }, index))) }), jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__tab-list"], role: "tablist", onKeyDown: handleKeyDown, ref: containerRef, children: [tabs.map((tab, index) => {
                        if (!visibleTabs.includes(index))
                            return null;
                        const isSelected = selected === index;
                        const showActions = !tab.isLocked && isSelected;
                        const tabPortalId = index.toString();
                        const isTabPortalOpen = portals[tabPortalId] || false;
                        const tabContent = (jsxRuntimeExports.jsxs("button", { className: classNames(styles$4["tabs__tab"], isSelected && styles$4["tabs__tab--selected"], disabled && styles$4["tabs__tab--disabled"], showActions && styles$4["tabs__tab--hasActions"]), onClick: () => handleTabClick(index), role: "tab", "aria-selected": isSelected, tabIndex: isSelected ? 0 : -1, disabled: disabled, "aria-expanded": showActions ? isTabPortalOpen : undefined, "aria-controls": showActions ? tabPortalId : undefined, children: [tab.content, showActions && (jsxRuntimeExports.jsx(Icon, { source: "ic-ChevronDown", size: 20, className: styles$4["tabs__tab-chevron"] }))] }, index));
                        if (tab.isLocked || !isSelected) {
                            return tabContent;
                        }
                        return (jsxRuntimeExports.jsx(PortalTrigger, { id: tabPortalId, triggerType: "click", closeOnOpenId: "all", children: tabContent }, index));
                    }), hiddenTabs.length > 0 && (jsxRuntimeExports.jsx(PortalTrigger, { id: moreViewsPortalId, triggerType: "click", closeOnOpenId: "all", children: jsxRuntimeExports.jsxs("button", { className: classNames(styles$4["tabs__tab"]), "aria-expanded": isMoreViewsOpen, "aria-controls": moreViewsPortalId, disabled: disabled, children: ["More views (", hiddenTabs.length, ")"] }) })), canCreateNewView && (jsxRuntimeExports.jsx(PortalTrigger, { id: createViewPortalId, triggerType: "click", closeOnOpenId: "all", children: jsxRuntimeExports.jsx(Button, { variant: "tertiary", icon: "ic-Plus", "aria-expanded": isCreateModalOpen, "aria-controls": createViewPortalId, disabled: disabled }) }))] }), selectedContent, tabs.map((tab) => {
                const isSelected = selected === tab.index;
                if (tab.isLocked || !isSelected || !tab.actions?.length)
                    return null;
                const tabPortalId = tab.index.toString();
                return (jsxRuntimeExports.jsx(PortalElement, { id: tabPortalId, closeOnOutsideClick: true, children: jsxRuntimeExports.jsx("div", { className: styles$4["tabs__actions-menu"], role: "menu", children: jsxRuntimeExports.jsx(TabActions, { actions: tab.actions, tabContent: tab.content, onClose: () => closePortalElement(tabPortalId), tabIndex: tab.index, onDeleteRequest: handleDeleteRequest, deleteViewPortalId: deleteViewPortalId }) }) }, tab.id));
            }), jsxRuntimeExports.jsx(PortalElement, { id: deleteViewPortalId, hasCurtain: true, closeOnOutsideClick: true, disableScroll: true, children: jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__modal"], children: [jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__modal-header"], children: [jsxRuntimeExports.jsx(Text, { variant: "headingMd", as: "h3", children: "Delete view" }), jsxRuntimeExports.jsx(Button, { variant: "tertiary", icon: "ic-Cross", onClick: () => closePortalElement(deleteViewPortalId) })] }), jsxRuntimeExports.jsx("div", { className: styles$4["tabs__modal-content"], children: jsxRuntimeExports.jsxs("p", { children: ["Are you sure you want to delete", " ", jsxRuntimeExports.jsxs("strong", { children: ["\"", tabToDeleteName, "\""] }), "?"] }) }), jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__modal-actions"], children: [jsxRuntimeExports.jsx(Button, { variant: "tertiary", onClick: () => closePortalElement(deleteViewPortalId), children: "Cancel" }), jsxRuntimeExports.jsx(Button, { variant: "primary", tone: "critical", onClick: handleDeleteConfirm, children: "Delete" })] })] }) }), jsxRuntimeExports.jsx(PortalElement, { id: moreViewsPortalId, closeOnOutsideClick: true, children: jsxRuntimeExports.jsx("div", { className: styles$4["tabs__more-views"], children: jsxRuntimeExports.jsx("div", { className: styles$4["tabs__more-views-wrapper"], role: "tablist", "aria-label": "Weitere Ansichten", children: hiddenTabs.map((tabIndex) => {
                            const tab = tabs[tabIndex];
                            const isSelected = selected === tabIndex;
                            return (jsxRuntimeExports.jsx("button", { className: classNames(styles$4["tabs__more-views-button"]), role: "tab", onClick: () => {
                                    handleTabClick(tabIndex);
                                    closePortalElement(moreViewsPortalId);
                                }, "aria-selected": isSelected, children: tab?.content }, tabIndex));
                        }) }) }) }), jsxRuntimeExports.jsx(PortalElement, { id: createViewPortalId, hasCurtain: true, closeOnOutsideClick: true, disableScroll: true, children: jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__modal"], children: [jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__modal-header"], children: [jsxRuntimeExports.jsx(Text, { variant: "headingMd", as: "h3", children: "Create new view" }), jsxRuntimeExports.jsx(Button, { variant: "tertiary", icon: "ic-Cross", onClick: () => {
                                        setNewViewName("");
                                        setViewNameError(null);
                                        closePortalElement(createViewPortalId);
                                    } })] }), jsxRuntimeExports.jsx("div", { className: styles$4["tabs__modal-content"], children: jsxRuntimeExports.jsx(TextField, { label: "Name", value: newViewName, autoFocus: true, onChange: handleViewNameChange, placeholder: "View Name", characterCounter: true, maxLength: 30, error: viewNameError, onKeyDown: (e) => {
                                    if (e?.key === "Enter") {
                                        handleCreateNewView();
                                    }
                                } }) }), jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__modal-actions"], children: [jsxRuntimeExports.jsx(Button, { onClick: () => {
                                        setNewViewName("");
                                        setViewNameError(null);
                                        closePortalElement(createViewPortalId);
                                    }, children: "Abbrechen" }), jsxRuntimeExports.jsx(Button, { variant: "primary", onClick: handleCreateNewView, disabled: !newViewName.trim() || !!viewNameError, children: "Erstellen" })] })] }) }), jsxRuntimeExports.jsx(PortalElement, { id: saveAsNewViewPortalId, hasCurtain: true, closeOnOutsideClick: true, disableScroll: true, children: jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__modal"], children: [jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__modal-header"], children: [jsxRuntimeExports.jsx(Text, { variant: "headingMd", as: "h3", children: "Save view as" }), jsxRuntimeExports.jsx(Button, { variant: "tertiary", icon: "ic-Cross", onClick: () => {
                                        setNewViewName("");
                                        setViewNameError(null);
                                        closePortalElement(saveAsNewViewPortalId);
                                    } })] }), jsxRuntimeExports.jsx("div", { className: styles$4["tabs__modal-content"], children: jsxRuntimeExports.jsx(TextField, { label: "Name", value: newViewName, autoFocus: true, onChange: handleViewNameChange, placeholder: "View Name", characterCounter: true, maxLength: 30, error: viewNameError, onKeyDown: (e) => {
                                    if (e?.key === "Enter") {
                                        handleCreateNewView();
                                    }
                                } }) }), jsxRuntimeExports.jsxs("div", { className: styles$4["tabs__modal-actions"], children: [jsxRuntimeExports.jsx(Button, { onClick: () => {
                                        setNewViewName("");
                                        setViewNameError(null);
                                        closePortalElement(saveAsNewViewPortalId);
                                    }, children: "Abbrechen" }), jsxRuntimeExports.jsx(Button, { variant: "primary", onClick: handleCreateNewView, disabled: !newViewName.trim() || !!viewNameError, children: "Erstellen" })] })] }) })] }));
};

var styles$3 = {"filters__pill-wrapper":"x-filters__pill-wrapper","filters__pill":"x-filters__pill","filters__pill-remove-button":"x-filters__pill-remove-button","filters__pill--applied":"x-filters__pill--applied","filters__pill--add":"x-filters__pill--add","filters__popover":"x-filters__popover","filters__popover-actions":"x-filters__popover-actions","filters__popover-footer":"x-filters__popover-footer","filters__popover-menu":"x-filters__popover-menu","filters__popover-menu-button":"x-filters__popover-menu-button"};

const FilterActions = ({ portals, menuFilterPortalId, setOpenFilter, availableFilters, appliedFilters, stableOrder, pendingFilters, onClearAll, }) => {
    const allFilterItems = require$$0.useMemo(() => {
        const filterMap = new Map();
        // Build map from applied first so applied metadata wins
        appliedFilters.forEach((appliedFilter) => {
            filterMap.set(appliedFilter.key, {
                key: appliedFilter.key,
                label: appliedFilter.label,
                isApplied: true,
                appliedData: appliedFilter,
            });
        });
        // Add pending where not applied
        pendingFilters.forEach((pendingFilter) => {
            if (!filterMap.has(pendingFilter.key)) {
                filterMap.set(pendingFilter.key, {
                    key: pendingFilter.key,
                    label: pendingFilter.label,
                    isApplied: false,
                    appliedData: null,
                });
            }
        });
        // Determine keys present and sort by stableOrder
        const presentKeys = Array.from(filterMap.keys());
        const sortedKeys = presentKeys.sort((a, b) => {
            const ai = stableOrder.indexOf(a);
            const bi = stableOrder.indexOf(b);
            const aIdx = ai === -1 ? Number.MAX_SAFE_INTEGER : ai;
            const bIdx = bi === -1 ? Number.MAX_SAFE_INTEGER : bi;
            return aIdx - bIdx;
        });
        return sortedKeys.map((key) => filterMap.get(key));
    }, [appliedFilters, pendingFilters, stableOrder]);
    return (jsxRuntimeExports.jsxs("div", { className: styles$3["filters__pill-wrapper"], "aria-live": "polite", children: [allFilterItems.map((filter) => {
                const isOpen = portals[filter.key] || false;
                return (jsxRuntimeExports.jsx(PortalTrigger, { id: filter.key, triggerType: "click", position: "bottom-start", onOpen: () => {
                        if (filter.isApplied) {
                            setOpenFilter({ key: filter.key, isPending: false });
                        }
                        else {
                            setOpenFilter({ key: filter.key, isPending: true });
                        }
                    }, children: jsxRuntimeExports.jsxs("button", { className: classNames(styles$3["filters__pill"], filter.isApplied ? styles$3["filters__pill--applied"] : ""), type: "button", "aria-expanded": isOpen, "aria-controls": filter.key, children: [jsxRuntimeExports.jsx(Text, { as: "span", variant: "bodySm", truncate: true, children: filter.label }), filter.isApplied ? (jsxRuntimeExports.jsx("button", { className: styles$3["filters__pill-remove-button"], onClick: (e) => {
                                    e.stopPropagation();
                                    filter.appliedData?.onRemove();
                                }, children: jsxRuntimeExports.jsx(Icon, { source: "ic-Cross", size: 18 }) })) : (jsxRuntimeExports.jsx(Icon, { source: "ic-ChevronDown", size: 20 }))] }) }, filter.key));
            }), jsxRuntimeExports.jsx(PortalTrigger, { id: menuFilterPortalId, triggerType: "click", children: jsxRuntimeExports.jsxs("button", { className: classNames(styles$3["filters__pill"], styles$3["filters__pill--add"]), type: "button", "aria-expanded": portals[menuFilterPortalId] || false, "aria-controls": menuFilterPortalId, disabled: availableFilters.length === 0, children: [jsxRuntimeExports.jsx(Text, { as: "span", variant: "bodySm", children: "Add filter" }), jsxRuntimeExports.jsx(Icon, { source: "ic-Plus", size: 12 })] }) }), appliedFilters.length > 0 && (jsxRuntimeExports.jsx(Button, { onClick: onClearAll, variant: "plain", children: "Clear all" }))] }));
};

const Filters = ({ queryValue, queryPlaceholder, focused, filters, appliedFilters = [], onQueryChange, onQueryClear, onClearAll, children, }) => {
    const [openFilter, setOpenFilter] = require$$0.useState(null);
    const [pendingFilters, setPendingFilters] = require$$0.useState([]);
    // Stable visual order of filter keys to prevent reordering when pending -> applied
    const [stableOrder, setStableOrder] = require$$0.useState([]);
    // Ref to hold the latest portal close handler
    const handlePortalCloseRef = require$$0.useRef(undefined);
    // This function contains the logic and is recreated when state changes
    const updatePortalCloseHandler = require$$0.useCallback(() => {
        handlePortalCloseRef.current = (filterKey) => {
            if (openFilter?.key === filterKey) {
                const wasEverApplied = appliedFilters.some((applied) => applied.key === filterKey);
                if (openFilter.isPending && !wasEverApplied) {
                    setPendingFilters((prev) => prev.filter((f) => f.key !== filterKey));
                }
                setOpenFilter(null);
            }
        };
    }, [openFilter, appliedFilters, setPendingFilters, setOpenFilter]);
    // Update the ref'd handler whenever the state it depends on changes
    require$$0.useEffect(() => {
        updatePortalCloseHandler();
    }, [updatePortalCloseHandler]);
    // This function's identity is stable and can be passed down
    const handlePortalClose = (filterKey) => {
        handlePortalCloseRef.current?.(filterKey);
    };
    const { portals, closePortalElement, openPortalElement } = usePortalProvider();
    const menuFilterPortalId = require$$0.useId();
    const availableFilters = require$$0.useMemo(() => {
        return filters.filter((filter) => !appliedFilters.some((applied) => applied.key === filter.key));
    }, [filters, appliedFilters]);
    const handleAddFilter = (filter) => {
        // Vor dem Hinzufügen eines neuen Filters, alte pending Filters mit gleichem Key entfernen
        setPendingFilters((prev) => prev.filter((f) => f.key !== filter.key));
        // Füge neuen pending Filter hinzu
        setPendingFilters((prev) => [...prev, filter]);
        // ensure new filter key is appended to stable order
        setStableOrder((prev) => prev.includes(filter.key) ? prev : [...prev, filter.key]);
        setOpenFilter({ key: filter.key, isPending: true });
        setTimeout(() => {
            closePortalElement(menuFilterPortalId);
            openPortalElement(filter.key);
        }, 0);
    };
    // Einfache onRemove Funktion ohne komplexe Konvertierung
    const appliedFiltersWithPendingRemoval = require$$0.useMemo(() => {
        return appliedFilters.map((appliedFilter) => ({
            ...appliedFilter,
            onRemove: () => {
                // Einfach entfernen und Portal schließen
                setPendingFilters((prev) => prev.filter((f) => f.key !== appliedFilter.key));
                if (openFilter?.key === appliedFilter.key) {
                    closePortalElement(appliedFilter.key);
                    setOpenFilter(null);
                }
                appliedFilter.onRemove();
            },
        }));
    }, [appliedFilters, openFilter, closePortalElement]);
    const handleClearAll = () => {
        // Schließe alle geöffneten Filter-Portale
        appliedFilters.forEach((filter) => {
            closePortalElement(filter.key);
        });
        setOpenFilter(null);
        setPendingFilters([]);
        setStableOrder([]);
        // Rufe das originale onClearAll auf
        onClearAll();
    };
    const handleClearFilter = (filterKey) => {
        // Für pending Filters: einfach entfernen
        if (openFilter?.isPending) {
            setPendingFilters((prev) => prev.filter((f) => f.key !== filterKey));
            closePortalElement(filterKey);
            setOpenFilter(null);
            return;
        }
        // Für applied Filters: onRemove aufrufen
        const appliedFilter = appliedFilters.find((f) => f.key === filterKey);
        if (appliedFilter) {
            appliedFilter.onRemove();
        }
    };
    // Überwache Änderungen an appliedFilters und aktualisiere openFilter entsprechend
    require$$0.useEffect(() => {
        if (!openFilter)
            return;
        const isApplied = appliedFilters.some((applied) => applied.key === openFilter.key);
        if (openFilter.isPending && isApplied) {
            // pending → applied
            setOpenFilter({ key: openFilter.key, isPending: false });
        }
        else if (!openFilter.isPending && !isApplied) {
            // applied → pending
            setOpenFilter({ key: openFilter.key, isPending: true });
            // Stelle sicher, dass der Filter in pendingFilters ist
            const filterConfig = filters.find((f) => f.key === openFilter.key);
            if (filterConfig &&
                !pendingFilters.some((f) => f.key === openFilter.key)) {
                setPendingFilters((prev) => [...prev, filterConfig]);
            }
        }
    }, [appliedFilters, openFilter, pendingFilters, filters]);
    // Maintain stableOrder whenever the sets of visible filters change
    require$$0.useEffect(() => {
        const presentKeys = [
            ...appliedFilters.map((f) => f.key),
            ...pendingFilters.map((f) => f.key),
        ];
        setStableOrder((prev) => {
            // Keep only keys that are still present
            const base = prev.filter((k) => presentKeys.includes(k));
            // Append any new keys in the order they appear now
            const appended = [];
            presentKeys.forEach((k) => {
                if (!base.includes(k) && !appended.includes(k))
                    appended.push(k);
            });
            return base.length === prev.length && appended.length === 0
                ? prev
                : [...base, ...appended];
        });
    }, [appliedFilters, pendingFilters]);
    return (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TextField, { value: queryValue, placeholder: queryPlaceholder, onChange: onQueryChange, onClearButtonClick: onQueryClear, prefix: jsxRuntimeExports.jsx(Icon, { source: "ic-Search" }), focused: focused, clearButton: true, labelHidden: true }), jsxRuntimeExports.jsx(FilterActions, { portals: portals, menuFilterPortalId: menuFilterPortalId, setOpenFilter: setOpenFilter, pendingFilters: pendingFilters, appliedFilters: appliedFiltersWithPendingRemoval, availableFilters: availableFilters, onClearAll: handleClearAll, stableOrder: stableOrder }), openFilter && (jsxRuntimeExports.jsx(PortalElement, { id: openFilter.key, onClose: () => handlePortalClose(openFilter.key), children: jsxRuntimeExports.jsx(FocusTrap, { active: true, children: jsxRuntimeExports.jsx("div", { className: styles$3["filters__popover"], children: jsxRuntimeExports.jsxs("div", { className: styles$3["filters__popover-actions"], children: [filters.find((f) => f.key === openFilter.key)?.filter, jsxRuntimeExports.jsx("div", { className: styles$3["filters__popover-footer"], children: jsxRuntimeExports.jsx(Button, { variant: "plain", onClick: () => handleClearFilter(openFilter.key), disabled: openFilter.isPending, children: "Clear" }) })] }) }) }) }, openFilter.key)), jsxRuntimeExports.jsx(PortalElement, { id: menuFilterPortalId, isFixed: true, children: jsxRuntimeExports.jsx("div", { className: styles$3["filters__popover"], children: jsxRuntimeExports.jsx("div", { className: styles$3["filters__popover-menu"], role: "menu", children: availableFilters.map((filter) => {
                            const filterDefinition = filters.find((f) => f.key === filter.key);
                            const isDisabled = filterDefinition?.disabled === true;
                            return (jsxRuntimeExports.jsx("button", { className: styles$3["filters__popover-menu-button"], onClick: () => handleAddFilter(filter), role: "menuitem", disabled: isDisabled, children: filter.label }, filter.key));
                        }) }) }) }), children] }));
};

var styles$2 = {"rangeSlider":"x-rangeSlider","rangeSlider--disabled":"x-rangeSlider--disabled","rangeSlider__label":"x-rangeSlider__label","rangeSlider__helpText":"x-rangeSlider__helpText","rangeSlider__container":"x-rangeSlider__container","rangeSlider__label-wrapper":"x-rangeSlider__label-wrapper","rangeSlider__input-wrapper":"x-rangeSlider__input-wrapper","rangeSlider__input":"x-rangeSlider__input","rangeSlider__output":"x-rangeSlider__output","rangeSlider__output--visible":"x-rangeSlider__output--visible","rangeSlider__output-bubble":"x-rangeSlider__output-bubble","rangeSlider__error":"x-rangeSlider__error"};

const RangeSlider = ({ label, labelAction, id, value, min = 0, max = 100, step = 1, output = false, helpText, error, disabled = false, prefix, suffix, onChange, onFocus, onBlur, }) => {
    const [currentValue, setCurrentValue] = require$$0.useState(value);
    const [isSliding, setIsSliding] = require$$0.useState(false);
    const [outputFactor, setOutputFactor] = require$$0.useState(0);
    require$$0.useEffect(() => {
        setCurrentValue(value);
    }, [value]);
    const isRange = Array.isArray(currentValue);
    const singleValue = isRange ? currentValue[0] : currentValue;
    const rangeValue = isRange ? currentValue : [min, singleValue];
    // Callback für die Berechnung des Output-Faktors
    const calculateOutputFactor = require$$0.useCallback((val, minVal, maxVal) => {
        const percentage = (val - minVal) / (maxVal - minVal);
        return 0.5 - percentage;
    }, []);
    const handleInputChange = require$$0.useCallback((e) => {
        const newValue = parseFloat(e.target.value);
        setCurrentValue(newValue);
        const newFactor = calculateOutputFactor(newValue, min, max);
        setOutputFactor(newFactor);
        onChange(newValue, id || "");
    }, [onChange, id, min, max, calculateOutputFactor]);
    // Initialberechnung beim Laden der Komponente
    require$$0.useEffect(() => {
        const initialFactor = calculateOutputFactor(singleValue, min, max);
        setOutputFactor(initialFactor);
    }, [singleValue, min, max, calculateOutputFactor]);
    const handleMouseDown = () => {
        setIsSliding(true);
        if (onFocus)
            onFocus();
    };
    const handleMouseUp = () => {
        setIsSliding(false);
        if (onBlur)
            onBlur();
    };
    const getPercentage = require$$0.useCallback((val) => {
        const totalSteps = (max - min) / step;
        const currentSteps = (val - min) / step;
        return (currentSteps / totalSteps) * 100;
    }, [min, max, step]);
    return (jsxRuntimeExports.jsxs("div", { className: `${styles$2.rangeSlider} ${disabled ? styles$2["rangeSlider--disabled"] : ""}`, style: {
            "--range-slider-min": min,
            "--range-slider-max": max,
            "--range-slider-current": singleValue,
            "--range-slider-progress": `${getPercentage(singleValue)}%`,
            "--range-slider-output-factor": outputFactor,
        }, children: [jsxRuntimeExports.jsxs("div", { className: styles$2["rangeSlider__label-wrapper"], children: [jsxRuntimeExports.jsx("label", { htmlFor: id, className: styles$2["rangeSlider__label"], children: label }), labelAction && (jsxRuntimeExports.jsx(Button, { variant: "plain", onClick: labelAction.onAction, "aria-label": labelAction.content, children: labelAction.content }))] }), jsxRuntimeExports.jsxs("div", { className: styles$2["rangeSlider__container"], children: [prefix && (jsxRuntimeExports.jsx("span", { className: styles$2["rangeSlider__prefix"], children: prefix })), jsxRuntimeExports.jsxs("div", { className: `${styles$2["rangeSlider__input-wrapper"]}`, children: [jsxRuntimeExports.jsx("input", { type: "range", className: styles$2["rangeSlider__input"], id: id, name: id, min: min, max: max, step: step, value: singleValue, disabled: disabled, onChange: handleInputChange, onMouseDown: handleMouseDown, onMouseUp: handleMouseUp }), output && (jsxRuntimeExports.jsx("output", { htmlFor: id, className: `${styles$2["rangeSlider__output"]} ${isSliding ? styles$2["rangeSlider__output--visible"] : ""}`, children: jsxRuntimeExports.jsx("div", { className: styles$2["rangeSlider__output-bubble"], children: jsxRuntimeExports.jsx("span", { className: styles$2["rangeSlider__output-text"], children: isRange
                                            ? `${rangeValue[0]} - ${rangeValue[1]}`
                                            : singleValue }) }) }))] }), suffix && (jsxRuntimeExports.jsx("span", { className: styles$2["rangeSlider__suffix"], children: suffix }))] }), helpText && (jsxRuntimeExports.jsx("div", { className: styles$2["rangeSlider__helpText"], children: helpText })), error && (jsxRuntimeExports.jsx("div", { className: styles$2["rangeSlider__error"], children: jsxRuntimeExports.jsx(InlineError, { fieldID: id || "", message: error }) }))] }));
};

var styles$1 = {"dataTable-container":"x-dataTable-container","dataTable":"x-dataTable","dataTable__table-header":"x-dataTable__table-header","dataTable__table-header-row":"x-dataTable__table-header-row","dataTable__table-header-button":"x-dataTable__table-header-button","dataTable__table-header-cell":"x-dataTable__table-header-cell","dataTable__table-row":"x-dataTable__table-row","dataTable__table-cell":"x-dataTable__table-cell","dataTable--numericColumn":"x-dataTable--numericColumn","dataTable--truncateCell":"x-dataTable--truncateCell","tableTotalsRow":"x-tableTotalsRow","tableFooterRow":"x-tableFooterRow","tableFooterCell":"x-tableFooterCell"};

var styles = {"pagination":"x-pagination"};

const Pagination = ({ nextKeys = [], previousKeys = [], nextTooltip, previousTooltip, hasNext = false, hasPrevious = false, accessibilityLabel, label, onNext, onPrevious, }) => {
    require$$0.useEffect(() => {
        const handleKeyDown = (event) => {
            if (nextKeys.includes(event.keyCode)) {
                if (hasNext && onNext) {
                    onNext();
                }
            }
            if (previousKeys.includes(event.keyCode)) {
                if (hasPrevious && onPrevious) {
                    onPrevious();
                }
            }
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [nextKeys, previousKeys, hasNext, hasPrevious, onNext, onPrevious]);
    return (jsxRuntimeExports.jsxs("nav", { className: styles.pagination, "aria-label": accessibilityLabel || "Pagination", children: [jsxRuntimeExports.jsx(PortalTrigger, { id: "tooltip-:prev", position: "bottom", triggerType: "hover", openTimeout: 300, closeTimeout: 300, isFixed: false, children: jsxRuntimeExports.jsx(Button, { variant: "secondary", onClick: onPrevious, disabled: !hasPrevious, icon: "ic-ChevronLeft", ariaLabel: "Previous" }) }), label && (jsxRuntimeExports.jsx(Text, { as: "span", variant: "bodySm", children: label })), jsxRuntimeExports.jsx(PortalTrigger, { id: "tooltip-:next", position: "bottom", triggerType: "hover", openTimeout: 300, closeTimeout: 300, isFixed: false, children: jsxRuntimeExports.jsx(Button, { variant: "secondary", onClick: onNext, disabled: !hasNext, icon: "ic-ChevronRight", ariaLabel: "Next" }) }), previousTooltip && (jsxRuntimeExports.jsx(PortalElement, { id: "tooltip-:prev", isFixed: false, closeTimeout: 300, children: jsxRuntimeExports.jsx("div", { className: "tooltip", children: previousTooltip }) })), nextTooltip && (jsxRuntimeExports.jsx(PortalElement, { id: "tooltip-:next", isFixed: false, closeTimeout: 300, children: jsxRuntimeExports.jsx("div", { className: "tooltip", children: nextTooltip }) }))] }));
};

const DataTable = ({ headings, rows, columnContentTypes, truncate = true, totals, totalsName, showTotalsInFooter, footerContent, sortable = [], defaultSortDirection = "ascending", initialSortColumnIndex, onSort, pagination, }) => {
    const [sortColumn, setSortColumn] = require$$0.useState(initialSortColumnIndex !== undefined ? initialSortColumnIndex : null);
    const [sortDirection, setSortDirection] = require$$0.useState(initialSortColumnIndex !== undefined ? defaultSortDirection : "ascending");
    // Berechne paginierte Zeilen
    const paginatedRows = require$$0.useMemo(() => {
        if (!pagination)
            return rows;
        const startIndex = (pagination.currentPage - 1) * pagination.pageSize;
        const endIndex = startIndex + pagination.pageSize;
        return rows.slice(startIndex, endIndex);
    }, [rows, pagination]);
    const sortedRows = require$$0.useMemo(() => {
        if (sortColumn === null) {
            return paginatedRows;
        }
        const sortableRows = [...paginatedRows];
        sortableRows.sort((a, b) => {
            const aValue = a[sortColumn];
            const bValue = b[sortColumn];
            const contentType = columnContentTypes[sortColumn];
            if (contentType === "numeric") {
                const result = (aValue ?? 0) - (bValue ?? 0);
                return sortDirection === "ascending" ? result : -result;
            }
            else {
                const aStr = String(aValue);
                const bStr = String(bValue);
                const result = aStr.localeCompare(bStr);
                return sortDirection === "ascending" ? result : -result;
            }
        });
        return sortableRows;
    }, [paginatedRows, sortColumn, sortDirection, columnContentTypes]);
    const handleNextPage = () => {
        if (pagination &&
            pagination.currentPage <
                Math.ceil(pagination.totalItems / pagination.pageSize)) {
            pagination.onPageChange(pagination.currentPage + 1);
        }
    };
    const handlePreviousPage = () => {
        if (pagination && pagination.currentPage > 1) {
            pagination.onPageChange(pagination.currentPage - 1);
        }
    };
    const handleHeaderClick = (index) => {
        if (!sortable[index])
            return;
        if (sortColumn === index) {
            // Gleiche Spalte - Wechsle zwischen ascending und descending
            const newDirection = sortDirection === "ascending" ? "descending" : "ascending";
            setSortDirection(newDirection);
            if (onSort) {
                onSort(index, newDirection);
            }
        }
        else {
            // Neue Spalte - Setze auf defaultSortDirection
            setSortColumn(index);
            setSortDirection(defaultSortDirection);
            if (onSort) {
                onSort(index, defaultSortDirection);
            }
        }
    };
    // Funktion zum Rendern der Summenzeile
    const renderTotalsRow = () => {
        if (!totals) {
            return null;
        }
        // Bestimmt den Namen für die erste Zelle der Summenzeile
        const totalHeading = totalsName
            ? rows.length === 1
                ? totalsName.singular
                : totalsName.plural
            : "Total";
        return (jsxRuntimeExports.jsxs("tr", { className: styles$1.tableTotalsRow, children: [jsxRuntimeExports.jsx("td", { className: `${styles$1["dataTable__table-cell"]}`, children: totalHeading }), totals.slice(1).map((total, index) => (jsxRuntimeExports.jsx("td", { className: classNames(styles$1["dataTable__table-cell"], columnContentTypes[index + 1] === "numeric" &&
                        styles$1["dataTable--numericColumn"]), children: total })))] }));
    };
    const hasTotals = totals && totals.length > 0;
    const hasFooter = (hasTotals && showTotalsInFooter) || footerContent;
    const totalPages = pagination
        ? Math.ceil(pagination.totalItems / pagination.pageSize)
        : 0;
    const hasNext = pagination ? pagination.currentPage < totalPages : false;
    const hasPrevious = pagination ? pagination.currentPage > 1 : false;
    const { currentPage, pageSize, totalItems, onPageChange, onPageSizeChange, pageSizeOptions, ...paginationProps } = pagination || {};
    return (jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: jsxRuntimeExports.jsxs("div", { className: styles$1["dataTable-container"], children: [jsxRuntimeExports.jsxs("table", { className: styles$1["dataTable"], children: [jsxRuntimeExports.jsxs("thead", { className: styles$1["dataTable__table-header"], children: [jsxRuntimeExports.jsx("tr", { className: styles$1["dataTable__table-header-row"], children: headings.map((heading, index) => {
                                        let ariaSortValue = undefined;
                                        if (sortable[index]) {
                                            ariaSortValue = sortColumn === index ? sortDirection : "none";
                                        }
                                        return (jsxRuntimeExports.jsx("th", { onClick: () => handleHeaderClick(index), className: classNames(styles$1["dataTable__table-header-cell"], sortable[index] &&
                                                styles$1["dataTable--sortable-header-cell"], columnContentTypes[index] === "numeric" &&
                                                styles$1["dataTable--numericColumn"]), "aria-sort": ariaSortValue, children: sortable[index] ? (jsxRuntimeExports.jsxs("button", { className: styles$1["dataTable__table-header-button"], children: [heading, jsxRuntimeExports.jsxs("span", { children: [jsxRuntimeExports.jsx(Icon, { source: "ic-TriangleUp", size: 12 }), jsxRuntimeExports.jsx(Icon, { source: "ic-TriangleDown", size: 12 })] })] })) : (heading) }, index));
                                    }) }), hasTotals && !showTotalsInFooter && renderTotalsRow()] }), jsxRuntimeExports.jsx("tbody", { children: sortedRows.map((row, rowIndex) => (jsxRuntimeExports.jsx("tr", { className: styles$1["dataTable__table-row"], children: row.map((cellData, cellIndex) => (jsxRuntimeExports.jsx("td", { className: classNames(styles$1["dataTable__table-cell"], columnContentTypes[cellIndex] === "numeric" &&
                                        styles$1["dataTable--numericColumn"], cellIndex === 0 &&
                                        truncate &&
                                        styles$1["dataTable--truncateCell"]), children: cellData }, cellIndex))) }, rowIndex))) }), hasFooter && (jsxRuntimeExports.jsxs("tfoot", { children: [hasTotals && showTotalsInFooter && renderTotalsRow(), footerContent && (jsxRuntimeExports.jsx("tr", { className: styles$1.tableFooterRow, children: jsxRuntimeExports.jsx("td", { className: styles$1.tableFooterCell, colSpan: headings.length, children: footerContent }) }))] }))] }), pagination && (jsxRuntimeExports.jsx(Pagination, { ...paginationProps, hasNext: hasNext, hasPrevious: hasPrevious, onNext: handleNextPage, onPrevious: handlePreviousPage, accessibilityLabel: "Tabellen-Navigation" }))] }) }));
};

exports.Badge = Badge;
exports.Button = Button;
exports.Checkbox = Checkbox;
exports.DataTable = DataTable;
exports.Filters = Filters;
exports.Icon = Icon;
exports.InlineError = InlineError;
exports.PortalElement = PortalElement;
exports.PortalProvider = PortalProvider;
exports.PortalTrigger = PortalTrigger;
exports.RadioButton = RadioButton;
exports.RangeSlider = RangeSlider;
exports.Spinner = Spinner;
exports.Tabs = Tabs;
exports.Tag = Tag;
exports.Text = Text;
exports.TextField = TextField;
exports.usePortalProvider = usePortalProvider;
//# sourceMappingURL=index.cjs.js.map
