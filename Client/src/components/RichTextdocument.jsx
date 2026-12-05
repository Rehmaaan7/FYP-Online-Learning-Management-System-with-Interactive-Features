

// import React, { useEffect } from "react";
// import { useQuill } from "react-quilljs";
// import "quill/dist/quill.snow.css";

// const RichTextEditor = ({ input, setInput }) => {
//   const { quill, quillRef } = useQuill({
//     theme: "snow",
//     modules: {
//       toolbar: [
//         [{ header: [1, 2, 3, false] }],
//         ["bold", "italic", "underline", "strike"],
//         [{ list: "ordered" }, { list: "bullet" }],
//         ["link", "image"],
//         ["clean"],
//       ],
//     },
//   });

//   // ✅ Sync backend data INTO editor
//   useEffect(() => {
//     if (quill && input) {
//       const current = quill.root.innerHTML;

//       // only update if editor is empty OR different
//       if (current === "<p><br></p>" || current !== input) {
//         quill.clipboard.dangerouslyPasteHTML(input);
//       }
//     }
//   }, [input, quill]);

//   // ✅ Sync editor typing OUT to state
//   useEffect(() => {
//     if (quill) {
//       const handler = () => {
//         const html = quill.root.innerHTML;
//         setInput(html);
//       };

//       quill.on("text-change", handler);

//       return () => {
//         quill.off("text-change", handler);
//       };
//     }
//   }, [quill]);

//   return (
//     <div style={{ background: "white" }}>
//       <div ref={quillRef} />
//     </div>
//   );
// };

// export default RichTextEditor;



// import React, { useEffect } from "react";
// import { useQuill } from "react-quilljs";
// import "quill/dist/quill.snow.css";

// const RichTextEditor = ({ input, setInput }) => {
//   const { quill, quillRef } = useQuill({
//     theme: "snow",
//     modules: {
//       toolbar: [
//         [{ header: [1, 2, 3, false] }],
//         ["bold", "italic", "underline", "strike"],
//         [{ list: "ordered" }, { list: "bullet" }],
//         ["link", "image"],
//         ["clean"],
//       ],
//     },
//   });

//   useEffect(() => {
//     if (quill) {
//       if (input) {
//         quill.clipboard.dangerouslyPasteHTML(input);
//       }

//       quill.on("text-change", () => {
//         const html = quill.root.innerHTML;
//         setInput(html);
//       });
//     }
//   }, [quill]);

//   return (
//     <div style={{ background: "white" }}>
//       <div ref={quillRef} />
//     </div>
//   );
// };

// export default RichTextEditor;










































import React, { useEffect, useRef } from "react";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";

const RichTextEditor = ({
  input = "",
  setInput,
  placeholder = "Write your content here...",
}) => {
  const isInternalChange = useRef(false);

  const { quill, quillRef } = useQuill({
    theme: "snow",
    placeholder,
    modules: {
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image"],
        ["clean"],
      ],
    },
  });

  // Sync external/backend data into Quill without clobbering active typing
  useEffect(() => {
    if (!quill) return;

    if (isInternalChange.current) {
      isInternalChange.current = false;
      return;
    }

    const nextHtml = input || "";
    const currentHtml = quill.root.innerHTML;
    const isEmptyEditor = currentHtml === "<p><br></p>" || currentHtml === "";

    if (!nextHtml && !isEmptyEditor) {
      quill.setText("");
      return;
    }

    if (nextHtml && currentHtml !== nextHtml) {
      const selection = quill.getSelection();
      quill.clipboard.dangerouslyPasteHTML(nextHtml);
      if (selection) {
        quill.setSelection(
          Math.min(selection.index, quill.getLength()),
          selection.length
        );
      }
    }
  }, [input, quill]);

  // Sync Quill edits back to parent state
  useEffect(() => {
    if (!quill || typeof setInput !== "function") return;

    const handler = () => {
      const html = quill.root.innerHTML;
      const normalized = html === "<p><br></p>" ? "" : html;
      isInternalChange.current = true;
      setInput(normalized);
    };

    quill.on("text-change", handler);

    return () => {
      quill.off("text-change", handler);
    };
  }, [quill, setInput]);

  return (
    <div className="lms-quill-wrapper w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-900 shadow-sm transition-colors focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus-within:border-emerald-400 dark:focus-within:ring-emerald-400/20">
      <div ref={quillRef} />

      <style>{`
        .lms-quill-wrapper .ql-toolbar.ql-snow {
          border: none;
          border-bottom: 1px solid rgb(228 228 231);
          background-color: rgb(250 250 250);
          padding: 0.625rem 0.75rem;
          display: flex;
          flex-wrap: wrap;
          gap: 0.25rem;
        }

        .dark .lms-quill-wrapper .ql-toolbar.ql-snow {
          border-bottom-color: rgb(39 39 42);
          background-color: rgb(24 24 27);
        }

        .lms-quill-wrapper .ql-container.ql-snow {
          border: none;
          font-family: inherit;
          font-size: 0.9375rem;
          background-color: rgb(255 255 255);
          color: rgb(24 24 27);
        }

        .dark .lms-quill-wrapper .ql-container.ql-snow {
          background-color: rgb(9 9 11);
          color: rgb(244 244 245);
        }

        .lms-quill-wrapper .ql-editor {
          min-height: 180px;
          padding: 1rem 1.125rem;
          line-height: 1.65;
        }

        @media (min-width: 768px) {
          .lms-quill-wrapper .ql-editor {
            min-height: 220px;
            padding: 1.25rem 1.5rem;
          }
        }

        .lms-quill-wrapper .ql-editor.ql-blank::before {
          color: rgb(161 161 170);
          font-style: normal;
        }

        .dark .lms-quill-wrapper .ql-editor.ql-blank::before {
          color: rgb(113 113 122);
        }

        .lms-quill-wrapper .ql-snow .ql-stroke {
          stroke: rgb(82 82 91);
        }

        .dark .lms-quill-wrapper .ql-snow .ql-stroke {
          stroke: rgb(161 161 170);
        }

        .lms-quill-wrapper .ql-snow .ql-fill {
          fill: rgb(82 82 91);
        }

        .dark .lms-quill-wrapper .ql-snow .ql-fill {
          fill: rgb(161 161 170);
        }

        .lms-quill-wrapper .ql-snow .ql-picker {
          color: rgb(63 63 70);
        }

        .dark .lms-quill-wrapper .ql-snow .ql-picker {
          color: rgb(212 212 216);
        }

        .lms-quill-wrapper .ql-snow .ql-picker-options {
          background-color: rgb(255 255 255);
          border: 1px solid rgb(228 228 231);
          border-radius: 0.75rem;
          padding: 0.25rem;
        }

        .dark .lms-quill-wrapper .ql-snow .ql-picker-options {
          background-color: rgb(24 24 27);
          border-color: rgb(39 39 42);
        }

        .lms-quill-wrapper .ql-snow button:hover,
        .lms-quill-wrapper .ql-snow button:focus,
        .lms-quill-wrapper .ql-snow .ql-picker-label:hover {
          background-color: rgb(236 253 245);
          border-radius: 0.5rem;
        }

        .dark .lms-quill-wrapper .ql-snow button:hover,
        .dark .lms-quill-wrapper .ql-snow button:focus,
        .dark .lms-quill-wrapper .ql-snow .ql-picker-label:hover {
          background-color: rgb(6 78 59 / 0.35);
        }

        .lms-quill-wrapper .ql-snow button.ql-active,
        .lms-quill-wrapper .ql-snow .ql-picker-label.ql-active {
          background-color: rgb(209 250 229);
          border-radius: 0.5rem;
        }

        .dark .lms-quill-wrapper .ql-snow button.ql-active,
        .dark .lms-quill-wrapper .ql-snow .ql-picker-label.ql-active {
          background-color: rgb(16 185 129 / 0.2);
        }

        .lms-quill-wrapper .ql-snow button.ql-active .ql-stroke,
        .lms-quill-wrapper .ql-snow button:hover .ql-stroke {
          stroke: rgb(5 150 105);
        }

        .dark .lms-quill-wrapper .ql-snow button.ql-active .ql-stroke,
        .dark .lms-quill-wrapper .ql-snow button:hover .ql-stroke {
          stroke: rgb(52 211 153);
        }

        .lms-quill-wrapper .ql-snow a {
          color: rgb(5 150 105);
          text-decoration: underline;
          text-decoration-color: rgb(250 204 21);
          text-underline-offset: 3px;
        }

        .dark .lms-quill-wrapper .ql-snow a {
          color: rgb(52 211 153);
          text-decoration-color: rgb(250 204 21);
        }
      `}</style>
    </div>
  );
};

export default RichTextEditor;