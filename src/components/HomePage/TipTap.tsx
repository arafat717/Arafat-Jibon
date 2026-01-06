"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import EditorToolbar from "./EditorToolbar";

type Props = {
    content?: string;
    onChange?: (html: string) => void;
};

export default function TiptapEditor({ content = "", onChange }: Props) {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Link.configure({
                openOnClick: false,
            }),
            Image,
        ],
        immediatelyRender: false,
        content,
        editorProps: {
            attributes: {
                class:
                    "prose prose-sm sm:prose lg:prose-lg focus:outline-none min-h-[200px]",
            },
        },
        onUpdate({ editor }) {
            onChange?.(editor.getHTML());
        },
    });

    if (!editor) return null;

    return (
        <div className="border rounded-md p-3">
            <EditorToolbar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    );
}
