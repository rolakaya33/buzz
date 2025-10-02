import { BiFontSize } from 'react-icons/bi';
import hero from './assets/8.png';
import { height, width } from '@fortawesome/free-solid-svg-icons/fa0';
import { CiTextAlignLeft } from 'react-icons/ci';
function Hero() {
    const HeroSct = {
        background: "linear-gradient(45deg, #4284ff, #b48dff)",
        fontFamily: "sans-serif",
        color: "white",
    }

    const heroCont = {
        display: "flex",
        justifyContent: "center",


    }
    const heroText = {
        position: "absolute",
        left: "400px",
    }
    const heroTitle = {
        fontSize: "90px",
        fontWeight: 700,

    }
    const hr = {
        width: "500px",
        position: "relative",
        left: "-150px",
        top: "-30px",
    }
    const p = {
        fontSize: "25px",
        fontWeight: 200,
        lineHeight: "35px",
        marginBottom: "50PX",
    }
    const heroBtn = {
        border: "white solid 3px",
        color: "white",
        padding: "15px 50px",
        textDecoration: "none",
    }
    const sct2 = {
        background: "#e5e5e5",
        fontFamily: "sans-serif",
        color: "white",

    }
    const cards = {
        display: "flex",
        justifyContent: "space-evenly",


    }
    const card = {
        width: "400px",
        height: "540px",
        boxShadow: "0 0 20PX  rgba(221, 219, 219, 1)",
        marginTop: "70px",
        background: "white",
        marginBottom: "70PX",

    }
    const bg = {
        background: "linear-gradient(35deg, #21ffcfff, #76a3f5ff, #ba99f7ff)",
        marginTop: "-75px",
    }
    const bg2 = {
        background: "linear-gradient(145deg, #21ffffff, #6699f8ff)",
        marginTop: "-75px",
    }
    const bg3 = {
        background: "linear-gradient(485deg, #e387ffff, #f776d0ff, #fa8b9dff)",
        marginTop: "-75px",
    }
    const cardHr = {
        width: "300px",
        height: "10px",
        background: "white",
        marginTop: "-60px",
    }
    const carBtn = {
        color: "white",

        textDecoration: "none",
        background: "rgba(48, 130, 236, 1)",
        padding: "15px 20px",
        marginLeft: "150px",

    }
    const cardP = {
        color: "black",
        fontSize: "20px",
        marginLeft: "20px",
        width: "330px",
        marginTop: "50px",
        marginBottom: "70PX",
        display: "flex",
        textAlign: "center",
    }
    const heroTitle2 = {
        fontSize: "90px",
        fontWeight: 700,
        display: "flex",
        justifyContent: "center",
        paddingTop: "50px",

    }
    const h2 = {
        fontSize: "30px",
        fontWeight: 200,
        display: "flex",
        justifyContent: "center",
        paddingBottom: "20px",
    }
    return (
        <>
            <section style={HeroSct} className="hero-sct">
                <div style={heroCont} className='hero'>
                    <div style={heroText} className="hero-text">
                        <h1 style={heroTitle} className='hero-title'>The perfect design <br /> for your website</h1>
                        <hr style={hr} className='hr' />
                        <p style={p} className='hero-p'>Free website builder.
                            Mobile-friendly. <br /> No coding  Joomla, WordPress, HTML, <br />
                            Windows, Mac OS and online</p>
                        <a href="#" style={heroBtn} className='hero-btn' > TRY NOW</a>
                    </div>
                    <img src={hero} alt="hero" className='hero-img' style={{
                        minWidth: "1000PX",
                        marginLeft: "900px",
                    }} />

                </div>
            </section>
            <section style={sct2}>
                <div style={cards} className='cards'>
                    <div style={card} className='card'>
                        <div style={bg}>
                            <h1 style={heroTitle2}>1000+</h1>
                            <hr style={cardHr} />
                            <h2 style={h2}>Templates</h2>
                        </div>
                        <p style={cardP}>Sample text. Lorem ipsum dolor sit amet, consectetur dipiscing elit nullam nunc justo sagittis suscipit ultrices.</p>
                        <a href="#" style={carBtn} className='card-btn'>more</a>
                    </div>
                    <div style={card} className='card'>
                        <div style={bg2}>
                            <h1 style={heroTitle2}>100k</h1>
                            <hr style={cardHr} />
                            <h2 style={h2}>HAPPY USERS</h2>
                        </div>
                        <p style={cardP}>Sample text. Lorem ipsum dolor sit amet, consectetur dipiscing elit nullam nunc justo sagittis suscipit ultrices.</p>
                        <a href="#" style={carBtn} className='card-btn'>more</a>
                    </div>
                    <div style={card} className='card'>
                        <div style={bg3}>
                            <h1 style={heroTitle2}>20+</h1>
                            <hr style={cardHr} />
                            <h2 style={h2}>EXPERIENCE</h2>
                        </div>
                        <p style={cardP}>Sample text. Lorem ipsum dolor sit amet, consectetur dipiscing elit nullam nunc justo sagittis suscipit ultrices.</p>
                        <a href="#" style={carBtn} className='card-btn'>more</a>
                    </div>

                </div>
                
            </section>
            
        </>
    );
}
export default Hero