import Image from "next/image";

import light from "../../public/images/about/sun-01.svg";
import dark from "../../public/images/about/vector.svg";

const DarkSwitch = ({ isLight, switchTheme }) => {
  return (
    <div id="my_switcher" className="my_switcher">
      <ul onClick={switchTheme}>
        {isLight ? (
          <li>
            <button data-theme="light" className="setColor light" aria-label="Switch to dark mode">
              <Image src={dark} alt="" aria-hidden="true" />
            </button>
          </li>
        ) : (
          <li>
            <button data-theme="dark" className="setColor dark" aria-label="Switch to light mode">
              <Image src={light} alt="" aria-hidden="true" />
            </button>
          </li>
        )}
      </ul>
    </div>
  );
};

export default DarkSwitch;
