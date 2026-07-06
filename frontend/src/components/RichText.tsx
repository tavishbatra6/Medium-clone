import { Dispatch, SetStateAction } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import TextStyle from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";

import { MenuBar } from "./MenuBar";
import "./RichText.scss";

interface RichTextProps {
  content: string;
  setContent: Dispatch<SetStateAction<string>>;
}

const FontSizeTextStyle = TextStyle.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      fontSize: {
        default: null,
        parseHTML: (element) => element.style.fontSize.replace("px", ""),
        renderHTML: (attributes) => {
          if (!attributes.fontSize) return {};
          return { style: `font-size: ${attributes.fontSize}` };
        },
      },
    };
  },
});

const RichText = ({ content, setContent }: RichTextProps) => {
  const contentEditor = useEditor({
    extensions: [
      StarterKit,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Placeholder.configure({
        placeholder: "Write your thoughts here...",
      }),
      Underline,
      Highlight,
      FontSizeTextStyle,
      Color,
      Image,
    ],
    content,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
  });

  return (
    <>
      <div className="w-full border border-gray-200 rounded-lg">
        <div className="px-3 py-2 border-b border-gray-200 bg-gray-50">
          <MenuBar editor={contentEditor!} />
        </div>
        <div className="richtext">
          <EditorContent editor={contentEditor} className="my-2" />
        </div>
      </div>
    </>
  );
};

export default RichText;
