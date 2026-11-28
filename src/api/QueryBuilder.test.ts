import { DEFAULT_SETTINGS } from "src/config/defaultSettings";
import { QueryBuilder } from "./QueryBuilder";

describe("QueryBuilder", () => {
	test("fetches fields used by filtered filename variables", () => {
		const settings = {
			...DEFAULT_SETTINGS,
			noteTemplate: "",
			filenameTemplate: "{{editionTitle}} ({{bookYear | lower}})",
		};

		const query = new QueryBuilder(settings).buildUserBooksQuery(0, 10);

		expect(query).toMatch(/book \{\s*title\s+release_date/);
	});

	test("keeps building queries with a legacy placeholder in saved settings", () => {
		const settings = {
			...DEFAULT_SETTINGS,
			noteTemplate: "",
			filenameTemplate: "{{legacy | unsupported}} {{editionYear | first}}",
		};

		const query = new QueryBuilder(settings).buildUserBooksQuery(0, 10);

		expect(query).toMatch(/edition \{\s*title\s+release_date/);
	});
});
