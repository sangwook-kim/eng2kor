import { Editor, MarkdownView, Notice, Plugin } from "obsidian";
import Inko from "inko";

export default class Eng2KorPlugin extends Plugin {
  private inko: Inko;

  async onload() {
    this.inko = new Inko();

    // 영어 → 한글 변환 명령
    this.addCommand({
      id: "convert-eng-to-kor",
      name: "선택한 텍스트를 한글로 변환 (Eng → Kor)",
      editorCallback: (editor: Editor, view: MarkdownView) => {
        this.convertSelection(editor, "en2ko");
      },
    });

    // 한글 → 영어 변환 명령 (반대 방향도 지원)
    this.addCommand({
      id: "convert-kor-to-eng",
      name: "선택한 텍스트를 영어로 변환 (Kor → Eng)",
      editorCallback: (editor: Editor, view: MarkdownView) => {
        this.convertSelection(editor, "ko2en");
      },
    });

    console.log("Eng2Kor plugin loaded");
  }

  onunload() {
    console.log("Eng2Kor plugin unloaded");
  }

  private convertSelection(editor: Editor, direction: "en2ko" | "ko2en") {
    const selection = editor.getSelection();

    if (!selection) {
      new Notice("텍스트를 선택해주세요");
      return;
    }

    let converted: string;

    if (direction === "en2ko") {
      converted = this.inko.en2ko(selection);
    } else {
      converted = this.inko.ko2en(selection);
    }

    editor.replaceSelection(converted);

    const directionText = direction === "en2ko" ? "한글" : "영어";
    new Notice(`${directionText}로 변환 완료`);
  }
}
