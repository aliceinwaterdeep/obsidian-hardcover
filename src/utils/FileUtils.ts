import { normalizePath } from "obsidian";
import { TemplateVariables } from "src/types";
import { renderTemplate } from "./TemplateParser";

export class FileUtils {
	sanitizeFilename(name: string): string {
		return name
			.replace(/[\\/:*?"<>|]/g, "") // remove illegal characters
			.replace(/\s+/g, " ") // replace multiple spaces with single space
			.trim() // remove leading/trailing spaces
			.replace(/\.+$/, "") // remove trailing dots (Obsidian doesn't allow them)
			.replace(/\s+$/, ""); // remove any trailing spaces left after dot removal
	}

	/**
	 * Sanitize a folder name (same rules as filenames - no trailing dots/spaces)
	 */
	sanitizeFolderName(name: string): string {
		return name
			.replace(/[\\/:*?"<>|]/g, "") // remove illegal characters
			.replace(/\s+/g, " ") // replace multiple spaces with single space
			.trim() // remove leading/trailing spaces
			.replace(/\.+$/, "") // remove trailing dots
			.replace(/\s+$/, ""); // remove any trailing spaces left after dot removal
	}

	normalizeText(text: string): string {
		return text
			.replace(/’/g, "'") // normalize curly apostrophe to straight
			.replace(/“/g, '"') // normalize curly quotes to straight
			.replace(/”/g, '"') // normalize other curly quote
			.replace(/–/g, "-") // normalize en dash to hyphen
			.replace(/—/g, "-"); // normalize em dash to hyphen
	}

	isRootOrEmpty(path: string): boolean {
		const normalizedPath = normalizePath(path);
		return !normalizedPath || normalizedPath === "/";
	}

	processFilenameTemplate(
		template: string,
		availableData: TemplateVariables,
	): string {
		const values: Record<string, string> = {
			bookId: availableData.bookId ? String(availableData.bookId) : "",
			editionId: availableData.editionId ? String(availableData.editionId) : "",
			bookTitle: availableData.bookTitle ?? "",
			editionTitle: availableData.editionTitle ?? "",
			bookAuthors: (availableData.bookAuthors ?? []).join(", "),
			editionAuthors: (availableData.editionAuthors ?? []).join(", "),
			bookYear: this.extractYear(availableData.bookReleaseDate),
			editionYear: this.extractYear(availableData.editionReleaseDate),
		};

		const filename = renderTemplate(template, values)
			// clean up empty brackets and extra spacing
			.replace(/\(\s*\)/g, "")
			.replace(/\[\s*\]/g, "")
			.replace(/\{\s*\}/g, "")
			.replace(/\s+-\s*$/g, "")
			.replace(/\s+/g, " ")
			.trim();

		return this.sanitizeFilename(filename) + ".md";
	}

	private extractYear(date?: string): string {
		const year = date ? new Date(date).getFullYear() : NaN;
		return isNaN(year) ? "" : String(year);
	}

	escapeMarkdownCharacters(text: string): string {
		return (
			text
				// brackets used for links in obsidian
				.replace(/\[/g, "\\[")
				.replace(/\]/g, "\\]")
				// obsidian formatting chars
				.replace(/\*/g, "\\*")
				.replace(/_/g, "\\_")
				.replace(/`/g, "\\`")
				// headings and tags
				.replace(/#/g, "\\#")
				// HTML tags
				.replace(/</g, "\\<")
		);
	}

	getDirectoryPath(fullPath: string): string | null {
		const pathSeparatorIndex = fullPath.lastIndexOf("/");
		return pathSeparatorIndex > 0
			? fullPath.substring(0, pathSeparatorIndex)
			: null;
	}
}
