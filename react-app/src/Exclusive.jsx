import { HiOutlineLightBulb } from "react-icons/hi";
import { CiGlobe, CiTextAlignCenter } from "react-icons/ci";
import img11 from './assets/38adf36a9fcd7deb2d03fc8a87703481.jpg';
import img22 from './assets/download1.jpg';
import { width } from "@fortawesome/free-solid-svg-icons/fa0";
import { height } from "@fortawesome/free-solid-svg-icons/fa1";
import { icon } from "@fortawesome/fontawesome-svg-core";
import { BsTextCenter } from "react-icons/bs";
function Exclusive() {
    const h1 = {
        fontSize: "50px",
        fontWeight: 700,
        color: "#4284ff",
        display: "flex",
        justifyContent: "center",
        marginTop: "105px",
    }
    const bg = {
        width: "130px",
        padding: "2px",
        background: "#4284ff",

    }
    const p = {
        fontSize: "25px",
        fontWeight: 300,
        display: "flex",
        justifyContent: "center",
        marginBottom: "100PX",
        textAlign: "center",
    }
    const sctBg = {
        backgroundImage: "linear-gradient(45deg, #f292b2, #b48dff)",
        fontFamily: "sans-serif",
        padding: "100px",
    }
    const boost = {
        display: "flex",
        justifyContent: "center",


    }
    const boostText = {
        backgroundImage: "linear-gradient(45deg, #10c8b8, #b48dff)",
        color: "white",
        width: "700px",
        height: "680px",
    }
    const boostH1 = {
        fontSize: "60px",
        fontWeight: 700,
        marginTop: "200px",
        marginLeft: "30px",
    }
    const boostP = {
        fontSize: "25px",
        fontWeight: 200,
        marginLeft: "30px",
    }
    const icon = {
        width: "360px",
        textAlign: "center",
        marginTop: "100px",
        color: "#4284ff",
        fontSize: "23px",
    }
    const img1 = {
        display: "flex",
        justifyContent: "center",
        background: "white",
    }
    const img2 = {
        display: "flex",
        justifyContent: "center",
        background: "white",
    }

    return (
        <>
            <section>
                <h1 style={h1} className="ex-h1">Exclusive desserts</h1>
                <hr style={bg} />
                <p style={p}>Paragraph. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur id <br />
                    suscipit ex. Suspendisse rhoncus laoreet purus quis elementum. Phasellus sed <br />
                    efficitur dolor, et ultricies sapien. Quisque fringilla sit amet dolor commodo efficitur. <br />
                    Aliquam et sem odio. In ullamcorper nisi nunc, et molestie ipsum iaculis sit amet.</p>
            </section>
            <section style={sctBg} className="ex-bg">
                <div style={boost} className="boost">
                    <div style={boostText} className="boost-text">
                        <h1 style={boostH1}>Boost Your <br /> Business Now </h1>
                        <p style={boostP}>We are creative agency, composed by a unique <br />
                            team of qualified and experienced <br />
                            professionals, dedicated to Graphic and Web <br />
                            Design, Internet, Audiovisual and Multimedia, <br />
                            Advertising and Marketing.</p>
                    </div>

                    <div>
                        <div style={img1} className="img1">
                            <div style={icon} className="">
                                <HiOutlineLightBulb size={100} color="#4284ff" />
                                <h2>Our Mission</h2>
                            </div>
                            <img src={img11} alt="1" className="img-1" style={{
                                width: "360PX",

                            }} />

                        </div>
                        <div style={img2} className="img1">
                            <img src={img22} alt="1"  className="img-1" style={{
                                minWidth: "360PX",
                                height: "320px",

                            }} />
                            <div style={icon}>
                                <CiGlobe size={100} color="#4284ff" />
                                <h2>Perfect Solution</h2>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Exclusive;