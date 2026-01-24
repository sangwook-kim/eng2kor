import { Editor, MarkdownView, Notice, Plugin } from "obsidian";
import Inko from "inko";

export default class Eng2KorPlugin extends Plugin {
  private inko: Inko;

  onload() {
    this.inko = new Inko();

    // English → Korean
    this.addCommand({
      id: "convert-eng-to-kor",
      name: "Convert selected English text to Korean",
      editorCallback: (editor: Editor, view: MarkdownView) => {
        this.convertSelection(editor, "en2ko");
      },
    });

    // Korean → English
    this.addCommand({
      id: "convert-kor-to-eng",
      name: "Convert selected Korean text to English",
      editorCallback: (editor: Editor, view: MarkdownView) => {
        this.convertSelection(editor, "ko2en");
      },
    });
  }

  private convertSelection(editor: Editor, direction: "en2ko" | "ko2en") {
    const selection = editor.getSelection();

    if (!selection) {
      new Notice("Please select text first");
      return;
    }

    let converted: string;

    if (direction === "en2ko") {
      converted = this.inko.en2ko(selection);
    } else {
      converted = this.inko.ko2en(selection);
    }

    editor.replaceSelection(converted);

    const directionText = direction === "en2ko" ? "Korean" : "English";
    new Notice(`Converted to ${directionText}`);
  }
}
