import img1 from './assets/w.jpg';
import img2 from './assets/professionalheadshots78.jpg';
import img3 from './assets/12.jpg';
import img4 from './assets/9202f308-d2fa-4b91-8372-465fbbb85982.jpg';
import img5 from './assets/94bae8886a54d42681804036742ba3fb.jpg';
import img6 from './assets/2.jpg';
import img7 from './assets/e7f3bd0d45dab6f8b86bdb0b934943d1.jpg';
import img8 from './assets/2ac332d21ef6b939ca726013597d7b2e.jpg';
import { text } from '@fortawesome/fontawesome-svg-core';
import { width } from '@fortawesome/free-solid-svg-icons/fa0';
function Team() {
    const sct = {
        fontFamily: "sans-serif",
    }
    const h1 = {
        fontSize: "50px",
        fontWeight: 700,
        color: "#4284ff",
        display: "flex",
        justifyContent: "center",
        marginTop: "105px",

    }
    const p = {
        color: "#808080",
        fontSize: "25px",
        fontWeight: 300,
        display: "flex",
        justifyContent: "center",

        textAlign: "center",
    }
    const cards = {
        display: "flex",
        justifyContent: "center",
        gap: "80px",
        marginTop: "100px",
    }
    const h4 = {
        textAlign: "center",
        fontSize: "25px",
        fontWeight: 700,
        color: "#4284ff",
    }
    const cardp = {
        textAlign: "center",
        fontSize: "25px",
        fontWeight: 300,
    }
    const card = {

    }
    const sect = {
        backgroundImage: "linear-gradient(45deg, #62f6e9, #b48dff)",
        fontFamily: "sans-serif",
        padding: "50px",
        marginTop: "100px",
    }
    const shall = {
        display: "flex",
        justifyContent: "center",
    }
    const text = {
        background: "white",
        width: "400px",
    }
    const shallH4 = {
        textAlign: "center",
        fontSize: "35px",
        fontWeight: 300,
        fontWeight: 700,

    }
    const textp = {
        textAlign: "center",
        fontSize: "20px",
        fontWeight: 300,
    }
    return (
        <>
            <section style={sct}>
                <h1 style={h1}>Our Team</h1>
                <p style={p}>Our methodical approach provides not only effective solutions, but we also provide <br />
                    creative answers and unparalleled services to challenges faced by our clients.
                </p>
                <div style={cards} className='cards'>
                    <div style={card}>
                        <img src={img1} alt="1" style={{
                            width: "330PX",
                        }} />
                        <h4 style={h4}>Connor Quinn</h4>
                        <p style={cardp}>President, CEO</p>
                    </div>

                    <div style={card}>
                        <img src={img2} alt="1" style={{
                            width: "330PX",
                            height: "386px",
                        }} />
                        <h4 style={h4}>Connor Quinn</h4>
                        <p style={cardp}>President, CEO</p>
                    </div>


                    <div style={card}>
                        <img src={img3} alt="1" style={{
                            width: "330PX",
                        }} />
                        <h4 style={h4}>Connor Quinn</h4>
                        <p style={cardp}>President, CEO</p>
                    </div>
                </div>

                <div style={cards} className='cards'>
                    <div style={card}>
                        <img src={img4} alt="1" style={{
                            width: "330PX",
                        }} />
                        <h4 style={h4}>Connor Quinn</h4>
                        <p style={cardp}>President, CEO</p>
                    </div>

                    <div style={card}>
                        <img src={img5} alt="1" style={{
                            width: "330PX",
                            height: "385px",
                        }} />
                        <h4 style={h4}>Connor Quinn</h4>
                        <p style={cardp}>President, CEO</p>
                    </div>


                    <div style={card}>
                        <img src={img6} alt="1" style={{
                            width: "330PX",
                        }} />
                        <h4 style={h4}>Connor Quinn</h4>
                        <p style={cardp}>President, CEO</p>
                    </div>
                </div>
            </section>
            <section style={sect}>
                <div style={shall} className='shall'>
                    <img src={img7} alt="8" className='s-img-1' style={{
                        width: "450PX",
                        height: "350px"
                    }} />
                    <div style={text}className='s-text-1'>
                        <h4 style={shallH4} >The justice shall be <br />
                            the highest law
                        </h4>
                        <p style={textp}>Phasellus scelerisque sed leo quis <br />
                            gravida. Fusce lobortis libero ut <br />
                            arcu blandit pharetra.</p>
                    </div>
                    <img src={img8} alt="8"  className='s-img-2' style={{
                        width: "430PX",
                        height: "350px",
                    }} />
                </div>
            </section>
        </>
    );
}

export default Team;