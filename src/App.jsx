import React, { useState } from "react";

const App = () => {
  const [title, settitle] = useState("");
  const [text, settext] = useState("");
  const [display, setdisplay] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Submitted successfully", title, text);
    setdisplay((prev) => [...prev, { title, text }]);
    settitle("");
    settext("");
  };
  const deleteNote = (idx) => {
    const copydisplay = [...display];
    copydisplay.splice(idx, 1);
    setdisplay(copydisplay);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-black text-white py-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-xl">
          <h3 className="text-3xl md:text-4xl font-extrabold text-indigo-200 mb-4">
            Add Notes
          </h3>
          <form onSubmit={submitHandler} className="flex flex-col gap-4">
            <input
              className="w-full px-4 py-3 bg-transparent border border-white/10 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              value={title}
              onChange={(e) => {
                settitle(e.target.value);
              }}
              type="text"
              placeholder="Enter Notes Heading"
            />
            <textarea
              className="w-full px-4 py-3 h-40 bg-transparent border border-white/10 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
              placeholder="Write Details"
              value={text}
              onChange={(e) => {
                settext(e.target.value);
              }}
            />
            <button
              type="submit"
              className="w-full bg-indigo-500 hover:bg-indigo-600 active:scale-95 transition transform text-white font-semibold py-3 rounded-lg shadow-md"
            >
              Add Note
            </button>
          </form>
        </section>

        <section className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-xl">
          <h4 className="text-3xl md:text-4xl font-extrabold text-indigo-200 mb-4">
            Your Notes
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {display.map((elem, idx) => {
              return (
                <article
                  key={idx}
                  className="relative p-4 rounded-xl shadow-lg transform transition hover:scale-105 bg-yellow-50 text-gray-900 break-words"
                  style={{ minHeight: 140 }}
                >
                  <h3 className="text-xl font-semibold mb-2">{elem.title}</h3>
                  <p className="text-sm leading-snug">{elem.text}</p>

                  <button
                    type="button"
                    onClick={() => {
                      deleteNote(idx);
                    }}
                    className="absolute top-3 right-3 bg-black text-white text-xs px-3 py-1 rounded-md hover:opacity-90 transition"
                    aria-label={`Delete note ${idx + 1}`}
                  >
                    Delete
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;
