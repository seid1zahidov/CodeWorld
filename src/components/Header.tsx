import  '../assets/header/Header.css'
import Logo from "../icon/logo.svg"
import MobilMenu from "../icon/MenuMobil.svg"
export default function Header() {
  return (
    <header>
        <div className="Header">
          <div className="HeaderLogo"><img src={Logo} alt="" /></div>
          <div className="HeaderText">
            <ul>
              <li>Haqqımızda</li>
              <li>İxtisaslar</li>
              <li>Təqaüdlər</li>
              <li>Əlaqə</li>
            </ul>
          </div>
          <div className="HeaderRegister">
            <button>Qeydiyat</button>
          </div>
          <div className="MobilMenu">
            <img src={MobilMenu} alt="" />
          </div>
        </div>
    </header>
  );
}
