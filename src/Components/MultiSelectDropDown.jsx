import React, { useEffect, useRef, useState } from "react";

const MultiSelectDropDown = ({ options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();
  const inputRef = useRef();
  const [selected, setSelected] = useState([]);
  const [text,setText] = useState("")

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const filteredOption = options.filter((option)=>option.value.toLowerCase().includes(text))


  const handleOption = (option) => {
    const isAlreadySelected = selected.some((o) => o.id === option.id);
    if (isAlreadySelected) {
        setSelected((prev) => prev.filter(o=>o.id!==option.id));
    } else {
      setSelected((prev) => [...prev, option]);
    }
  };

  return (
    <div className="container">
      <div className="title">Multi Select Dropdown</div>
      <div className="wrapper" ref={dropdownRef}>
        <div className="trigger" onClick={() => setIsOpen(true)}>
          <div className="selected-container">
            {selected.length > 0 ? (
              selected.map((item) => (
                <span className="tag" key={item.id}>
                  {item.label}
                  <button className="remove-btn">x</button>
                </span>
              ))
            ) : (
              <span>Select options...</span>
            )}
          </div>

          <div className="">
            {selected.length > 0 && (
              <button className="clear-btn" onClick={()=>setSelected([])}>Clear All</button>
            )}
            <span className="arrow" arial-hidden="true">
              {isOpen ? "↑" : "↓"}
            </span>
          </div>
        </div>
        {isOpen && (
          <div className="dropdown">
            <input
              type="text"
              value={text}
              onChange={(e)=>setText(e.target.value)}
              className="search-input"
              placeholder="Search ..."
              ref={inputRef}
            />
            <div className="options-list">
              {filteredOption.map((option) => {
                return (
                  <div
                    className="option"
                    key={option.id}
                    onClick={() => handleOption(option)}
                  >
                    <input
                      type="checkbox"
                      checked={selected.some((o) => o.id === option.id)}
                      onChange={() => {}}
                    />
                    <span>{option.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiSelectDropDown;
