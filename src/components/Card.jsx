import React from "react";
import { FileText, Download, X } from "lucide-react";
import { motion } from "motion/react";

function Card({ data, reference }) {
    // Map of allowed Tailwind classes for tag colors
    const tagColors = {
        green: "bg-green-600",
        blue: "bg-blue-600",
        red: "bg-red-600",
        yellow: "bg-yellow-600",
    };

    return (
        <motion.div
            drag
            dragConstraints={reference}
            whileHover={{ scale: 1.05 }}
            dragElastic={0.5}
            dragTransition={{ bounceStiffness: 100, bounceDamping: 10 }}
            className="relative w-64 h-80 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-800 text-white px-6 py-8 shadow-xl hover:shadow-2xl transition"
        >
            {/* Header */}
            <div className="flex items-center gap-2">
                <FileText size={22} />
                <span className="text-sm opacity-70">Document</span>
            </div>

            {/* Description */}
            <p className="text-base mt-5 font-semibold leading-tight">{data.desc}</p>

            {/* Footer */}
            <div className="footer absolute bottom-0 w-full left-0">
                {/* File info & button */}
                <div className="flex items-center justify-between px-6 py-3 border-t border-white/10">
                    <h5 className="text-sm opacity-80">{data.filesize}</h5>
                    <span className="w-8 h-8 bg-zinc-700 rounded-full flex items-center justify-center hover:bg-zinc-600 transition">
                        {data.close ? <X /> : <Download size={18} />}
                    </span>
                </div>

                {/* Tag */}
                <div
                    className={`w-full py-3 flex items-center justify-center cursor-pointer hover:opacity-90 transition
    ${data.tag.tagColor === "green" && "bg-green-600"}
    ${data.tag.tagColor === "blue" && "bg-blue-600"}
    ${data.tag.tagColor === "red" && "bg-red-600"}
    ${data.tag.tagColor === "yellow" && "bg-yellow-600"}
  `}
                >
                    <h3 className="text-sm font-semibold">{data.tag.tagTitle}</h3>
                </div>
            </div>
        </motion.div>
    );
}

export default Card;
