import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useOnClickOutside } from "usehooks-ts";

const App = () => {
  const [search, setSearch] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const ref = useRef(null);
  useOnClickOutside(ref, () => setSearch(false));
  return (
    <div className="h-dvh relative flex justify-center items-center">
      <AnimatePresence>
        {search && (
          <motion.div
            ref={ref}
            layoutId="search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delayChildren: 0.5 }}
            className="absolute rounded-xl w-full max-w-[400px] top-10 flex gap-1.5 items-center justify-between bg-neutral-300/20 px-3 py-2"
          >
            <div className="flex items-center gap-2.5">
              <Search className="text-neutral-400 size-5" />

              <motion.input
                layoutId="input"
                value={inputValue}
                type="text"
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Username or Email"
                className="border-none  focus:border-none py-2 px-1.5 focus:outline-0 text-neutral-400"
              />
            </div>
            {inputValue ? (
              <motion.button
                layoutId="submit"
                onClick={() => {
                  setSearch(false);
                  setInputValue("");
                }}
                className="bg-black/10 p-1 rounded-full cursor-pointer"
              >
                <X className="text-neutral-400 size-4" />
              </motion.button>
            ) : (
              <motion.span
                layoutId="submit"
                className="bg-black block text-white px-2 text-[0.8rem] rounded-2xl"
              >
                Post
              </motion.span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        layoutId="search"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full mx-auto max-w-[400px] rounded-xl border border-neutral-400/20 "
      >
        <div className="flex flex-col px-2 py-3 gap-2 text-center">
          <motion.div className="flex flex-col gap-1.5">
            <p className="text-neutral-500">Click to search for users</p>
          </motion.div>

          <motion.button
            layoutId="input"
            whileTap={{ scale: 0.98 }}
            style={{ willChange: "transform" }}
            className="bg-neutral-600 cursor-pointer rounded-xl text-white py-2.5"
            onClick={() => {
              setSearch((search) => !search);
            }}
          >
            Search Now
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default App;
