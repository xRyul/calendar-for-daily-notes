import type { ISettings } from "src/settings";

export function getDefaultSettings(
  overrides: Partial<ISettings> = {}
): ISettings {
  return Object.assign(
    {},
    {
      weekStart: "sunday",
      shouldConfirmBeforeCreate: false,
      rememberViewState: true,
      calendarZoom: 130,
      listViewZoom: 95,
      wordsPerDot: 50,

      listViewMinWords: 0,
      listViewIncludeCreatedDays: true,
      listViewGroupingPreset: "year",
      listViewSortOrder: "desc",
      listViewShowCounts: false,

      showWeeklyNote: false,
      weeklyNoteFolder: "",
      weeklyNoteFormat: "",
      weeklyNoteTemplate: "",
      localeOverride: "system-default",

      titleProvider: "ollama",
      localChatBaseUrl: "http://127.0.0.1:1234/v1",
      localChatModel: "",
      ollamaTitlesEnabled: false,
      ollamaBaseUrl: "http://127.0.0.1:11434",
      ollamaModel: "gemma3:4b",
      ollamaMaxChars: 8000,
      ollamaRequestTimeoutMs: 15000,
      ollamaTitleCacheMaxEntries: 1000,
    },
    overrides
  );
}
