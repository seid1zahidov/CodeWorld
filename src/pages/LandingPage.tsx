import "../assets/landingPage/index.css";
import JoinUsImg from "../img/9b32f59ce316a31700e1172cac937baabaccd9ca (1).jpg";
import AboutRightIcon from "../icon/Component 1.svg";
import AboutCardlineIcon from "../icon/Line 4.svg";
import AboutCardRightIcon from "../icon/Component 2.svg";
import ManualCarousel from "../components/ManualCarousel.tsx";
import ScholarshipsCardIcon from "../icon/cardicon.svg"
import ReactionsImg from "../img/Rectangle 8.svg"
import RactionCarusel from "../components/RactionCarusel.tsx";
const cardsData = [
  {
    title: "Qrafik Dizayn",
    hoverTitle: "Adobe Photoshop/ Illustrator",
    hoverText: "Lorem ipsum dolor sit amet consectetur adipisicing.",
    mainIcon: AboutCardRightIcon,
    lineIcon: AboutCardlineIcon,
    hoverIcon: AboutRightIcon,
  },
  {
    title: "UX/UI Design",
    hoverTitle: "Figma/Adobe XD",
    hoverText: "UI və UX dizayn nümunələri.",
    mainIcon: AboutCardRightIcon,
    lineIcon: AboutCardlineIcon,
    hoverIcon: AboutRightIcon,
  },
  {
    title: "Frontend ",
    hoverTitle: "React / JavaScript",
    hoverText: "Frontend texnologiyaları və layihələr.",
    mainIcon: AboutCardRightIcon,
    lineIcon: AboutCardlineIcon,
    hoverIcon: AboutRightIcon,
  },
  {
    title: "Backend ",
    hoverTitle: "React / JavaScript",
    hoverText: "Frontend texnologiyaları və layihələr.",
    mainIcon: AboutCardRightIcon,
    lineIcon: AboutCardlineIcon,
    hoverIcon: AboutRightIcon,
  },
  {
    title: "Data Analitika ",
    hoverTitle: "React / JavaScript",
    hoverText: "Frontend texnologiyaları və layihələr.",
    mainIcon: AboutCardRightIcon,
    lineIcon: AboutCardlineIcon,
    hoverIcon: AboutRightIcon,
  },
  {
    title: "QA ",
    hoverTitle: "React / JavaScript",
    hoverText: "Frontend texnologiyaları və layihələr.",
    mainIcon: AboutCardRightIcon,
    lineIcon: AboutCardlineIcon,
    hoverIcon: AboutRightIcon,
  }
];



export default function LandingPage() {
  return (
    <>
      <main>
        <section className="JoinUsSection">
          <div className="JoinUsSectionImg">
            <img src={JoinUsImg} alt="" />
            <div className="JoinUsSectionImgText">
              <h1>Bizimlə təhsildə yeniliyə doğru addım at!</h1>
              <h5>Axtardığın ixtisaslar burda</h5>
              <ul>
                <li>Qrafik Dizayn</li>
                <li>UX/UI design</li>
                <li>Frontend proqramlaşdırma</li>
                <li>Backend proqramlaşdırma</li>
                <li>Data Analitika</li>
              </ul>
              <button>Bizə qoşul</button>
            </div>
          </div>
        </section>

        <section className="About">
          <div className="AboutUp">
            <span>Kurslarımız</span>
            <img src={AboutRightIcon} alt="" />
          </div>
          <div className="AboutCards">
            {cardsData.map((card, index) => (
              <div className="Card" key={index}>
                <div className="face">
                  <h1>{card.title}</h1>
                  <img src={card.mainIcon} alt="" />
                  <img className="line" src={card.lineIcon} alt="" />
                </div>
                <div className="hovers">
                  <h1>{card.hoverTitle}</h1>
                  <div className="text">
                    <p>{card.hoverText}</p>
                    <img src={card.hoverIcon} alt="" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>


        <section className="Teacher">
          <div className="TeacherUp">
            <span>Müəllimlərimiz</span>
            <img src={AboutRightIcon} alt="" />
          </div>
          <div  >
            <ManualCarousel />

          </div>
        </section>


        <section className="Scholarships">
          <div className="ScholarshipsUp">
            <span>Təqaüdlər</span>
            <img src={AboutRightIcon} alt="" />
          </div>
          <div className="ScholarshipsCard">
            <div className="line"><img style={{ width: "700px" }} src={AboutCardlineIcon} alt="" /></div>
            <div className="cards">
              <div className="card">
                <img style={{ display: "inline" }} src={ScholarshipsCardIcon} alt="" />
                <img style={{ display: "inline", marginTop: "-70px", marginLeft: 27 }} src={AboutRightIcon} alt="" />

                <h1>Sosial Dəstək Təqaüdü</h1>
                <p>Maddi imkanı məhdud olan, lakin öyrənmək həvəsi güclü olan tələbələr üçün nəzərdə tutulub.</p>
              </div>
              <div className="card">
                <img style={{ display: "inline" }} src={ScholarshipsCardIcon} alt="" />
                <img style={{ display: "inline", marginTop: "-70px", marginLeft: 27 }} src={AboutRightIcon} alt="" />

                <h1>Sosial Dəstək Təqaüdü</h1>
                <p>Maddi imkanı məhdud olan, lakin öyrənmək həvəsi güclü olan tələbələr üçün nəzərdə tutulub.</p>
              </div>
              <div className="card">
                <img style={{ display: "inline" }} src={ScholarshipsCardIcon} alt="" />
                <img style={{ display: "inline", marginTop: "-70px", marginLeft: 27 }} src={AboutRightIcon} alt="" />

                <h1>Sosial Dəstək Təqaüdü</h1>
                <p>Maddi imkanı məhdud olan, lakin öyrənmək həvəsi güclü olan tələbələr üçün nəzərdə tutulub.</p>
              </div>
              <div className="card">
                <img style={{ display: "inline" }} src={ScholarshipsCardIcon} alt="" />
                <img style={{ display: "inline", marginTop: "-70px", marginLeft: 27 }} src={AboutRightIcon} alt="" />

                <h1>Sosial Dəstək Təqaüdü</h1>
                <p>Maddi imkanı məhdud olan, lakin öyrənmək həvəsi güclü olan tələbələr üçün nəzərdə tutulub.</p>
              </div>
            </div>
            <div className="line"><img style={{ width: "700px" }} src={AboutCardlineIcon} alt="" /></div>
              <button>İndi müraciət et</button>
          </div>
        </section>

        <section className="Reaction">
           <div className="ReactionUp">
            <span>Tələbələrimizin rəyləri</span>
            <img src={AboutRightIcon} alt="" />
          </div>
          <div className="Reactionmain">
            <div className="ReactionsmainImg">
              <img src={ReactionsImg} alt="" />
            </div>
            <div className="ReactionsmainCarusel">
              <RactionCarusel />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
