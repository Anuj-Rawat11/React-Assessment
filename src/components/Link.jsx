import React from "react";

function Link({ value, setDropDown }) {
  const [isDown, setIsDown] = useState(false);
  const list = ["View", "Avis Pre Check", "Get E receipt"];
  useEffect(() => {
    if (isDown) {
      setDropDown(list);
    }
  });
  return (
    <li onClick={() => setIsDown(!isDown)}>
      {value.text}
      {value.dropdown && <span>*</span>}
    </li>
  );
}

export default Link;
