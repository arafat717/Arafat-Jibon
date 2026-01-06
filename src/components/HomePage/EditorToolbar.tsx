"use client";

import { Editor } from "@tiptap/react";
import {
    Bold,
    Italic,
    Strikethrough,
    Heading2,
    Heading3,
    List,
    ListOrdered,
    Quote,
    Code,
    Undo,
    Redo,
    Pilcrow,
} from "lucide-react";

type Props = {
    editor: Editor | null;
};

export default function EditorToolbar({ editor }: Props) {
    if (!editor) return null;

    const buttonClass = (active = false) =>
        `
    flex items-center gap-1 rounded-md border px-2 py-1 text-sm
    transition hover:bg-gray-100
    ${active ? "bg-gray-200 font-medium" : ""}
  `;

    return (
        <div className="flex flex-wrap gap-2 border-b pb-3 mb-3">
            {/* Text */}
            <button
                className={buttonClass(editor.isActive("bold"))}
                onClick={() => editor.chain().focus().toggleBold().run()}
            >
                <Bold size={16} /> Bold
            </button>

            <button
                className={buttonClass(editor.isActive("italic"))}
                onClick={() => editor.chain().focus().toggleItalic().run()}
            >
                <Italic size={16} /> Italic
            </button>

            <button
                className={buttonClass(editor.isActive("strike"))}
                onClick={() => editor.chain().focus().toggleStrike().run()}
            >
                <Strikethrough size={16} /> Strike
            </button>

            {/* Headings */}
            <button
                className={buttonClass(editor.isActive("heading", { level: 2 }))}
                onClick={() =>
                    editor.chain().focus().toggleHeading({ level: 2 }).run()
                }
            >
                <Heading2 size={16} /> H2
            </button>

            <button
                className={buttonClass(editor.isActive("heading", { level: 3 }))}
                onClick={() =>
                    editor.chain().focus().toggleHeading({ level: 3 }).run()
                }
            >
                <Heading3 size={16} /> H3
            </button>

            <button
                className={buttonClass(editor.isActive("paragraph"))}
                onClick={() => editor.chain().focus().setParagraph().run()}
            >
                <Pilcrow size={16} /> P
            </button>

            {/* Lists */}
            <button
                className={buttonClass(editor.isActive("bulletList"))}
                onClick={() => editor.chain().focus().toggleBulletList().run()}
            >
                <List size={16} /> Bullet
            </button>

            <button
                className={buttonClass(editor.isActive("orderedList"))}
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
            >
                <ListOrdered size={16} /> Numbered
            </button>

            {/* Block */}
            <button
                className={buttonClass(editor.isActive("blockquote"))}
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
            >
                <Quote size={16} /> Quote
            </button>

            <button
                className={buttonClass(editor.isActive("codeBlock"))}
                onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            >
                <Code size={16} /> Code
            </button>

            {/* History */}
            <button
                className={buttonClass()}
                onClick={() => editor.chain().focus().undo().run()}
                disabled={!editor.can().undo()}
            >
                <Undo size={16} /> Undo
            </button>

            <button
                className={buttonClass()}
                onClick={() => editor.chain().focus().redo().run()}
                disabled={!editor.can().redo()}
            >
                <Redo size={16} /> Redo
            </button>
        </div>
    );
}
