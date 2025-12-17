module.exports = {
    extends: [
      "stylelint-config-standard-scss"
    ],
    plugins: [
      "stylelint-scss"
    ],
    rules: {
      /* SCSS colors */
      "color-function-notation": null,
      "alpha-value-notation": null,
      "color-function-alias-notation": null,
  
      /* BEM */
      "selector-class-pattern": null,
  
      /* ordering */
      "no-descending-specificity": null,
  
      /* animations */
      "keyframes-name-pattern": null,
  
      /* media queries */
      "media-feature-range-notation": null,
  
      /* SCSS values & functions */
      "declaration-property-value-no-unknown": null,
  
      /* SCSS at-rules */
      "at-rule-no-unknown": null,
      "scss/at-rule-no-unknown": true,
  
      /* imports */
      "import-notation": null,
  
      /* scss modern syntax – not required */
      "scss/no-global-function-names": null,
  
      /* cosmetic rules – disable */
      "color-hex-length": null,
      "rule-empty-line-before": null
    }
  };
  