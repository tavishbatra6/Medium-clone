import { useCallback, useMemo, useState } from "react";
import { Editor } from "@tiptap/react";

import { textSizeButtons } from "../data/textSizeButtons";
import { textColorButton } from "../data/textColorButton";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Blockquote,
  Bold,
  BulletList,
  Code,
  Highlight,
  HorizontalRule,
  Image,
  Italic,
  OrderedList,
  Strike,
  TextColor,
  TextSize,
  Underline,
} from "../assets/icons";

export const MenuBar = ({ editor }: { editor: Editor }) => {
  const [showTextSize, setShowTextSize] = useState(false);
  const [showTextColor, setShowTextColor] = useState(false);

  const toggleTextSize = useCallback(
    () => setShowTextSize((prev) => !prev),
    []
  );

  const toggleTextColor = useCallback(
    () => setShowTextColor((prev) => !prev),
    []
  );

  const toggleSize = useCallback(
    (e: React.MouseEvent<HTMLLIElement, MouseEvent>) => {
      const target = (e.target as HTMLElement).closest("button");
      if (!target) return;

      const fontSize = target.getAttribute("data-text-size");
      if (!fontSize) return;

      editor
        .chain()
        .focus()
        .setMark("textStyle", { fontSize: `${fontSize}px` })
        .run();
    },
    [editor]
  );

  const editorButtons1 = useMemo(
    () => [
      { command: "toggleBold", icon: <Bold />, type: "bold" },
      { command: "toggleItalic", icon: <Italic />, type: "italic" },
      { command: "toggleUnderline", icon: <Underline />, type: "underline" },
      { command: "toggleStrike", icon: <Strike />, type: "strike" },
      { command: "toggleHighlight", icon: <Highlight />, type: "highlight" },
      { command: "toggleCode", icon: <Code />, type: "code" },
    ],
    []
  );

  const editorButtons2 = useMemo(
    () => [
      { command: "setImage", icon: <Image />, type: "image" },
      {
        command: "toggleBulletList",
        icon: <BulletList />,
        type: "bullet-list",
      },
      {
        command: "toggleOrderedList",
        icon: <OrderedList />,
        type: "ordered-list",
      },
      { command: "toggleBlockquote", icon: <Blockquote />, type: "blockquote" },
      {
        command: "setHorizontalRule",
        icon: <HorizontalRule />,
        type: "horizontal-rule",
      },
    ],
    []
  );

  const editorAlignButtons = useMemo(
    () => [
      { command: "setTextAlignL", icon: <AlignLeft />, type: "left" },
      { command: "setTextAlignC", icon: <AlignCenter />, type: "center" },
      { command: "setTextAlignR", icon: <AlignRight />, type: "right" },
    ],
    []
  );

  const EditorButton = ({
    editor,
    command,
    icon,
    type,
  }: {
    editor: Editor;
    command: string;
    icon: JSX.Element;
    type: string;
  }) => {
    const handleClick = useCallback(() => {
      const chain = editor.chain().focus();

      switch (command) {
        case "toggleBold":
          chain.toggleBold().run();
          break;
        case "toggleItalic":
          chain.toggleItalic().run();
          break;
        case "toggleUnderline":
          chain.toggleUnderline().run();
          break;
        case "toggleStrike":
          chain.toggleStrike().run();
          break;
        case "toggleHighlight":
          chain.toggleHighlight().run();
          break;
        case "toggleCode":
          chain.toggleCode().run();
          break;
        case "setTextAlignL":
          chain.setTextAlign("left").run();
          break;
        case "setTextAlignC":
          chain.setTextAlign("center").run();
          break;
        case "setTextAlignR":
          chain.setTextAlign("right").run();
          break;
        case "toggleBulletList":
          chain.toggleBulletList().run();
          break;
        case "toggleOrderedList":
          chain.toggleOrderedList().run();
          break;
        case "toggleBlockquote":
          chain.toggleBlockquote().run();
          break;
        case "setHorizontalRule":
          chain.setHorizontalRule().run();
          break;
        case "setImage": {
          const url = window.prompt(
            "Enter image URL:",
            "https://placehold.co/600x400"
          );
          if (url) {
            chain.setImage({ src: url }).run();
          }
          break;
        }
        default:
          console.warn(`Command '${command}' is not implemented.`);
      }
    }, [editor, command]);

    return (
      <button
        onMouseDown={handleClick}
        type="button"
        className={`p-1.5 text-gray-500 rounded-md hover:text-gray-900 ${
          editor.isActive(
            type === "left" || type === "center" || type === "right"
              ? { textAlign: type }
              : type
          )
            ? "bg-slate-200 hover:bg-slate-300"
            : "hover:bg-gray-100"
        }`}
      >
        {icon}
      </button>
    );
  };

  return (
    <div className="control-group">
      <div className="flex items-center">
        {editorButtons1.map(({ command, icon, type }) => (
          <EditorButton
            key={type}
            command={command}
            icon={icon}
            type={type}
            editor={editor}
          />
        ))}

        <div>
          <button
            onClick={toggleTextSize}
            type="button"
            className={`${
              showTextSize
                ? "bg-slate-200 hover:bg-slate-300"
                : "hover:bg-gray-100"
            } p-1.5 text-gray-500 rounded-md cursor-pointer hover:text-gray-900 hover:bg-gray-100`}
          >
            <TextSize />
            <span className="sr-only">Text size</span>
          </button>
          <div
            className={`${
              !showTextSize && "hidden"
            } z-10 w-72 rounded-md bg-white p-2 shadow-sm absolute`}
          >
            <ul
              className="space-y-1 text-sm font-medium"
              aria-labelledby="toggleTextSizeButton"
            >
              {textSizeButtons.map((button) => (
                <li key={button.size} onClick={(e) => toggleSize(e)}>
                  <button
                    type="button"
                    data-text-size={button.size}
                    className="flex justify-between items-center w-full text-base rounded-sm px-3 py-2 hover:bg-gray-100 text-gray-900"
                  >
                    {button.text}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <button
            type="button"
            onClick={toggleTextColor}
            className={`${
              showTextColor
                ? "bg-slate-200 hover:bg-slate-300"
                : "hover:bg-gray-100"
            } p-1.5 text-gray-500 rounded-md cursor-pointer hover:text-gray-900`}
          >
            <TextColor />
            <span className="sr-only">Text color</span>
          </button>
          <div
            className={`${
              !showTextColor && "hidden"
            } z-10 w-48 rounded-sm bg-white p-2 shadow-sm absolute`}
          >
            <div className="grid grid-cols-6 gap-2 group mb-3 items-center p-1.5 rounded-lg hover:bg-gray-100">
              <input
                type="color"
                id="color"
                value="#e66465"
                readOnly
                className="border-gray-200 border bg-gray-50 rounded-md p-px px-1 hover:bg-gray-50 group-hover:bg-gray-50 w-full h-8 col-span-3"
              />
              <label
                htmlFor="color"
                className="text-gray-500 text-sm font-medium col-span-3 group-hover:text-gray-900"
              >
                Pick a color
              </label>
            </div>
            <div className="grid grid-cols-6 gap-1 mb-3">
              {textColorButton.map((button) => (
                <button
                  key={button.color}
                  type="button"
                  onClick={() =>
                    editor.chain().focus().setColor(button.color).run()
                  }
                  style={{ backgroundColor: `${button.color}` }}
                  className="w-6 h-6 rounded-md"
                >
                  <span className="sr-only">{button.text}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                editor.chain().focus().unsetMark("textStyle").run()
              }
              className="py-1.5 text-sm font-medium text-gray-500 focus:outline-none bg-white rounded-lg hover:bg-gray-100 hover:text-gray-900 focus:z-10 focus:ring-4 focus:ring-gray-100 "
            >
              Reset color
            </button>
          </div>
        </div>

        <div className="px-1">
          <span className="block w-px h-4 bg-gray-300"></span>
        </div>

        {editorAlignButtons.map(({ command, type, icon }) => (
          <EditorButton
            key={type}
            command={command}
            type={type}
            icon={icon}
            editor={editor}
          />
        ))}
      </div>
      <div className="flex items-center gap-2 pt-2 flex-wrap">
        {editorButtons2.map(({ command, type, icon }) => (
          <EditorButton
            key={type}
            command={command}
            type={type}
            icon={icon}
            editor={editor}
          />
        ))}
      </div>
    </div>
  );
};
