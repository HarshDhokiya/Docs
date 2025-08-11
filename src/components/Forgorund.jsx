import React, { useRef, useState } from "react";
import Card from "./Card";

function Foreground() {
  const ref = useRef(null);

  const [cards, setCards] = useState([]);
  const [form, setForm] = useState({
    desc: "",
    filesize: "",
    close: true,
    tagTitle: "",
    tagColor: "green",
    isOpen: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCard = {
      id: Date.now(),
      desc: form.desc,
      filesize: form.filesize,
      close: form.close,
      tag: {
        isOpen: form.isOpen,
        tagTitle: form.tagTitle,
        tagColor: form.tagColor,
      },
    };
    setCards([...cards, newCard]);
    setForm({
      desc: "",
      filesize: "",
      close: true,
      tagTitle: "",
      tagColor: "green",
      isOpen: false,
    });
  };

  return (
    <div className="fixed top-0 left-0 z-[3] w-full h-full flex flex-col p-6 gap-6">
      {/* Modern form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-md text-white p-6 rounded-2xl shadow-lg flex flex-wrap items-end gap-4"
      >
        <div className="flex flex-col">
          <label className="text-sm opacity-80">Description</label>
          <input
            name="desc"
            placeholder="Enter description"
            value={form.desc}
            onChange={handleChange}
            className="p-2 rounded-lg text-black"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm opacity-80">File Size</label>
          <input
            name="filesize"
            placeholder="e.g. 1.2mb"
            value={form.filesize}
            onChange={handleChange}
            className="p-2 rounded-lg text-black"
            required
          />
        </div>

        <div className="flex flex-col items-center">
          <label className="text-sm opacity-80">Close Button</label>
          <input
            type="checkbox"
            name="close"
            checked={form.close}
            onChange={handleChange}
            className="scale-125"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm opacity-80">Tag Title</label>
          <input
            name="tagTitle"
            placeholder="Optional"
            value={form.tagTitle}
            onChange={handleChange}
            className="p-2 rounded-lg text-black"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm opacity-80">Tag Color</label>
          <select
            name="tagColor"
            value={form.tagColor}
            onChange={handleChange}
            className="p-2 rounded-lg text-black"
          >
            <option value="green">Green</option>
            <option value="blue">Blue</option>
            <option value="red">Red</option>
            <option value="yellow">Yellow</option>
          </select>
        </div>

        <div className="flex flex-col items-center">
          <label className="text-sm opacity-80">Tag Open?</label>
          <input
            type="checkbox"
            name="isOpen"
            checked={form.isOpen}
            onChange={handleChange}
            className="scale-125"
          />
        </div>

        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 transition px-6 py-2 rounded-lg font-semibold shadow-md"
        >
          Add Card
        </button>
      </form>

      {/* Cards */}
      <div
        ref={ref}
        className="flex gap-5 flex-wrap overflow-auto p-2 scrollbar-hide"
      >
        {cards.map((item) => (
          <Card key={item.id} data={item} reference={ref} />
        ))}
      </div>
    </div>
  );
}

export default Foreground;
