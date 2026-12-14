// Box colors per general category in the topics treemap. Text on them is white. Each category keeps its
// color however the paper counts change.

// The slate shades the site's buttons use (slate-800, 600, 500, 400): one hue, told apart only by lightness.
const SLATE_COLORS = {
  Reasoning: "#1D293D",
  "Tasks with reasoning": "#1D293D",
  Linguistics: "#45556C",
  "Cross-lingual tasks": "#62748E",
  "General NLP tasks": "#90A1B9",
  "Expert Knowledge": "#1D293D",
};

// Muted colors at the saturation and lightness of the site's slate-600 (#45556C, about 22 to 25 percent
// saturation and 35 percent lightness), with a different hue per category, so they fit the site but are
// easier to tell apart.
const MUTED_HUE_COLORS = {
  Reasoning: "#45556C",
  "Tasks with reasoning": "#45556C",
  Linguistics: "#437059",
  "Cross-lingual tasks": "#594370",
  "General NLP tasks": "#705943",
  "Expert Knowledge": "#704352",
};

// The set in use; switch to SLATE_COLORS to compare.
export const TOPIC_CATEGORY_COLORS = MUTED_HUE_COLORS;

// Used for any category that has no color above yet.
export const FALLBACK_TOPIC_COLOR = "#62748E";
