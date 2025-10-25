import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import Logo from "../icon/Footerlogo.svg"
import ContackLogo from "../icon/Frame 70.svg"
import "../assets/fotter/index.css"
export default function Footer() {
    return (
        <footer className="Footer">
            <div className="FooterSpecialty">
                <ul>
                    <img src={Logo} alt="" />
                    <li className="mt-[30px] mb-[10px] font-[500] text-[24px]">İxtisaslar</li>
                    <div className=" w-[282px] h-[105px]">
                        <div className="flex flex-wrap gap-2">
                            <li>Qrafik Dizayn</li>
                            <li>UX/Uİ Dizayn</li>
                            <li>Frontend</li>
                            <li>Backend</li>
                            <li>Data Analitika</li>
                            <li>QA</li>
                        </div>
                    </div>
                </ul>
            </div>
            <div className="FooterContack mt-[26.5px]">
                <img src={ContackLogo} alt="" />
                <ul className="mt-[20px]">
                    <li className="text-[24px] font-[500]">Digər</li>
                    <li>Məxfilik</li>
                    <li>Bizimlə əlaqə</li>
                </ul>
            </div>
        </footer>
    );
}
