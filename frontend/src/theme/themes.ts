import type { ThemeTokens } from "./tokens";

export interface Theme {
  id: string;
  name: string;
  base: "dark" | "light";
  tokens: ThemeTokens;
  // Imported VS Code themes only: the file in the themes folder, the tokens the contrast guard
  // changed, and conversion warnings.
  file?: string;
  adjusted?: string[];
  warnings?: string[];
}

export const fontUi = '"Inter Variable", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
export const fontMono = 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace';

const layout = {
  fontUi,
  fontMono,
  fontSizeUi: "13px",
  fontSizeMono: "12.5px",
  radiusXs: "3px",
  radiusSmall: "5px",
  radius: "7px",
  radiusLarge: "10px",
};

// Dark and Light take their chrome (surfaces, text, accents, status and method colors, tints,
// shadow) from the approved redesign in docs/design/mockups/tokens.css, marked "Restly redesign" where
// it matters. Their editor values (selection, scrollbars, line highlight, syntax) and the border
// strengths stay VS Code's Dark Modern and Light Modern, which the guard in vscode.ts checks like any
// imported theme.

// Dark editor values follow VS Code Dark Modern: extensions/theme-defaults/themes/dark_modern.json,
// which includes dark_plus.json and dark_vs.json. Restly's surface is #262626 instead of #1f1f1f, so
// input.border, dropdown.border and checkbox.border #434343 and editor.lineHighlightBorder #2f2f2f
// are Dark Modern's colors lifted to match.
const darkTokens: ThemeTokens = {
  ...layout,
  surface: "#262626",
  surfaceRaised: "#1e1e1e", // Restly redesign
  surfaceOverlay: "#2b2b2b",
  surfaceHover: "#2f2f2f",
  surfaceActive: "#383838",
  surfaceInput: "#2c2c2c",

  text: "#e3e3e3",
  textSubtle: "#a6a6a6",
  textSubtlest: "#929292", // Restly redesign #8d8d8d, lifted to 4.5:1 on surfaceOverlay

  border: "#434343", // Restly redesign #3d3d3d, kept so table grids stay visible
  borderSubtle: "#3e3e3e", // Restly redesign #333333, kept for the same reason
  borderControl: "#434343",
  borderFocus: "#4d8ef7",

  primary: "#6aa3ff",
  primaryButton: "#2d6fdb",
  primaryButtonHover: "#2862c4",
  primaryButtonText: "#ffffff",
  primaryTint: "rgba(77, 142, 247, 0.14)",
  info: "#6aa3ff",
  success: "#4cc38a",
  successTint: "rgba(76, 195, 138, 0.13)",
  notice: "#e0b25c",
  warning: "#e0b25c",
  warningTint: "rgba(224, 178, 92, 0.13)",
  danger: "#f18181", // Restly redesign #f07a7a
  dangerTint: "rgba(240, 122, 122, 0.13)",

  // Muted set: similar lightness, saturation held low, POST amber instead of yellow
  methodGet: "#5fbf8f",
  methodPost: "#e0b25c",
  methodPut: "#6ba4e8", // Restly redesign #6aa3e8
  methodPatch: "#b99be8",
  methodDelete: "#e98484", // Restly redesign #e88080
  methodHead: "#9ca1a7", // Restly redesign #9aa0a6
  methodOptions: "#d99a6c",
  methodWs: "#5cc0d0",

  varDefined: "#5fbf8f",
  varDefinedBg: "rgba(95, 191, 143, 0.14)",
  varUndefined: "#f18787", // Restly redesign #f07a7a
  varUndefinedBg: "rgba(240, 122, 122, 0.14)",

  selection: "#275079", // editor.selectionBackground #264f78
  scrollbarThumb: "rgba(121, 121, 121, 0.4)", // scrollbarSlider.background #79797966
  scrollbarThumbHover: "rgba(100, 100, 100, 0.7)",
  lineHighlight: "rgba(0, 0, 0, 0)", // VS Code has no default editor.lineHighlightBackground
  lineHighlightBorder: "#2f2f2f",

  syntaxString: "#ce9178",
  syntaxNumber: "#b5cea8",
  syntaxKeyword: "#569cd6",
  syntaxProperty: "#9cdcfe",
  syntaxComment: "#6a9955",
  syntaxPunctuation: "#cccccc",
  syntaxBoolean: "#569cd6",

  shadowOverlay: "0 0 0 1px rgba(0, 0, 0, 0.35), 0 12px 32px rgba(0, 0, 0, 0.45)", // Restly redesign
  overlayBackdrop: "rgba(0, 0, 0, 0.42)",
};

// Light editor values follow VS Code Light Modern: light_modern.json, which includes light_plus.json
// and light_vs.json.
const lightTokens: ThemeTokens = {
  ...layout,
  surface: "#ffffff",
  surfaceRaised: "#f6f6f7", // Restly redesign
  surfaceOverlay: "#ffffff",
  surfaceHover: "#efeff1",
  surfaceActive: "#e6e6e9",
  surfaceInput: "#ffffff",

  text: "#1d1d1f",
  textSubtle: "#5a5a60",
  textSubtlest: "#6e6e74",

  border: "#d1d1d5", // Restly redesign #d6d6da, 1.4:1 on surfaceRaised
  borderSubtle: "#d1d1d5", // Restly redesign #e4e4e7, too faint: #d9d9dd is 1.30:1 on surfaceRaised
  borderControl: "#d1d1d5", // Restly redesign #d6d6da, 1.4:1 on surfaceRaised
  borderFocus: "#1f63d1",

  primary: "#1f62d0", // Restly redesign #1f63d1
  primaryButton: "#1f63d1",
  primaryButtonHover: "#1b57b8",
  primaryButtonText: "#ffffff",
  primaryTint: "rgba(31, 99, 209, 0.1)",
  info: "#1f63d1",
  success: "#157647", // Restly redesign #17804d
  successTint: "rgba(23, 128, 77, 0.1)",
  notice: "#8d5d00", // Restly redesign #8f5f00
  warning: "#8f5f00",
  warningTint: "rgba(143, 95, 0, 0.1)",
  danger: "#b73838", // Restly redesign #c23b3b
  dangerTint: "rgba(194, 59, 59, 0.09)",

  methodGet: "#157647", // Restly redesign #17804d
  methodPost: "#8d5e00", // Restly redesign #8f5f00
  methodPut: "#1f5fbf",
  methodPatch: "#7447bd",
  methodDelete: "#ba3939", // Restly redesign #c23b3b
  methodHead: "#5a5a60",
  methodOptions: "#a24f17",
  methodWs: "#0f7183", // Restly redesign #0f7385

  varDefined: "#177d4b", // Restly redesign #17804d
  varDefinedBg: "rgba(23, 128, 77, 0.1)",
  varUndefined: "#c23b3b",
  varUndefinedBg: "rgba(194, 59, 59, 0.09)",

  selection: "#add6ff",
  scrollbarThumb: "rgba(100, 100, 100, 0.4)", // scrollbarSlider.background #64646466
  scrollbarThumbHover: "rgba(100, 100, 100, 0.7)",
  lineHighlight: "rgba(0, 0, 0, 0)",
  lineHighlightBorder: "#eeeeee", // VS Code default editor.lineHighlightBorder

  syntaxString: "#a31515",
  syntaxNumber: "#098658",
  syntaxKeyword: "#0000ff",
  syntaxProperty: "#0451a5",
  syntaxComment: "#008000",
  syntaxPunctuation: "#3b3b3b",
  syntaxBoolean: "#0000ff",

  shadowOverlay: "0 0 0 1px rgba(0, 0, 0, 0.08), 0 12px 32px rgba(0, 0, 0, 0.14)", // Restly redesign
  overlayBackdrop: "rgba(0, 0, 0, 0.18)",
};

// One Dark Pro (github.com/Binaryify/OneDark-Pro, themes/OneDark-Pro.json).
// Uses OneDark-Pro's signature blue accent (#4d78cc/#61afef/#528bff) for primary actions and focus
// instead of its flat gray button/focusBorder, separates the three text tiers cleanly, lifts
// error/variable/method tokens to OneDark-Pro's real palette, and gives overlays a crisp 1px ring.
const oneDarkTokens: ThemeTokens = {
  ...layout,
  surface: "#282c34",
  surfaceRaised: "#21252b",
  surfaceOverlay: "#242830",
  surfaceHover: "#2e3440",
  surfaceActive: "#353c4a",
  surfaceInput: "#21252b",

  text: "#dce0e8",
  textSubtle: "#a2aab9",
  textSubtlest: "#8e96a7",

  border: "#3e4452", // panel.border
  borderSubtle: "#3e4452",
  borderControl: "#404754",
  borderFocus: "#528bff", // editorCursor.foreground

  primary: "#61afef", // textLink.foreground / inlineChatInput.focusBorder
  primaryButton: "#436ec0", // activityBarBadge.background (#4d78cc), tuned for 4.5:1 white text
  primaryButtonHover: "#3961ad",
  primaryButtonText: "#ffffff",
  info: "#61afef",
  success: "#98c379",
  notice: "#e5c07b",
  warning: "#e5c07b",
  danger: "#f58e96",
  primaryTint: "rgba(97, 175, 239, 0.14)",
  successTint: "rgba(152, 195, 121, 0.14)",
  warningTint: "rgba(229, 192, 123, 0.14)",
  dangerTint: "rgba(224, 108, 117, 0.14)",

  // Authentic OneDark-Pro accent palette
  methodGet: "#98c379",
  methodPost: "#e5c07b",
  methodPut: "#61afef",
  methodPatch: "#d494e6",
  methodDelete: "#ef8b93",
  methodHead: "#a2aab9",
  methodOptions: "#e09662",
  methodWs: "#56b6c2",

  varDefined: "#98c379",
  varDefinedBg: "rgba(152, 195, 121, 0.14)",
  varUndefined: "#f28a92",
  varUndefinedBg: "rgba(224, 108, 117, 0.15)",

  selection: "#3e4a61", // #67769660 over #282c34
  scrollbarThumb: "rgba(92, 99, 112, 0.45)",
  scrollbarThumbHover: "rgba(116, 125, 145, 0.72)",
  lineHighlight: "#2c313c", // editor.lineHighlightBackground
  lineHighlightBorder: "rgba(0, 0, 0, 0)", // VS Code drops the default border when a theme sets a fill

  syntaxString: "#98c379",
  syntaxNumber: "#d19a66",
  syntaxKeyword: "#c678dd",
  syntaxProperty: "#e5757e",
  syntaxComment: "#8f96a3",
  syntaxPunctuation: "#abb2bf",
  syntaxBoolean: "#d19a66",

  shadowOverlay: "0 0 0 1px rgba(0, 0, 0, 0.45), 0 16px 40px rgba(0, 0, 0, 0.55)",
  overlayBackdrop: "rgba(13, 15, 20, 0.52)",
};

export const dark: Theme = { id: "dark", name: "Dark", base: "dark", tokens: darkTokens };
export const light: Theme = { id: "light", name: "Light", base: "light", tokens: lightTokens };
export const oneDark: Theme = { id: "oneDark", name: "One Dark", base: "dark", tokens: oneDarkTokens };

export const builtinThemes: Theme[] = [dark, light, oneDark];
