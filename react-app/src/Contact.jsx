import { height, width } from "@fortawesome/free-solid-svg-icons/fa0"

function Contact() {
    const contact = {
        background: "#4284ff",
        width: "700px",
        height: "700px",
        marginLeft: "600px",
    }
    const h4 = {
        fontSize: "36px",
        color: "white",
        textAlign: "center",
        padding: "50px",
        wordSpacing: "4px",


    }
    const adresP = {
        color: "white",
        textAlign: "center",
        fontSize: "23px",
        marginTop: "-70px",

    }
    const numberP = {
        color: "white",
        textAlign: "center",
        fontSize: "23px",
    }
    const gamil = {
        color: "#b8cdf3ff",
        fontSize: "23px",
        textDecoration: "none",
        display: "flex",
        justifyContent: "center",

    }
    const aBtn = {
        textDecoration: "none",
        display: "block",
        color: "white",
        background: "#b48dff",
        width: "90px",
        fontSize: "20px",
        marginLeft: "90px",
        marginTop: "20px",
        textAlign: "center",
        padding: "20px",
    }
    const form = {
        marginTop: "40px",

    }
    const input = {
        width: "500px",
        marginLeft: "90px",
        height: "40px",
        marginTop: "20px",
        border:"none",

    }
    const inputt = {
        width: "500px",
        marginLeft: "90px",
        height: "100px",
        marginTop: "20px",
        border:"none",
    }

    return (
        <section>
            <div style={contact} className="contact">
                <h4 style={h4}>Empire State Building</h4>
                <p style={adresP}>350 5th Ave, New York, NY 10118</p>
                <p style={numberP}>1 212-736-3100</p>
                <a href="#" style={gamil}>contacts@esbnyc.com</a>
                <form action="" style={form}>
                    <input type="text" placeholder="Name" name="Name" style={input}  className="input"/>
                    <input type="email" placeholder="Email" style={input}  className="input" />
                    <textarea name="message" id="" rows="4" cols="50" placeholder="Message" style={inputt}  className="input"></textarea>
                    <a href="#" style={aBtn} className="aBtn">Submit</a>
                </form>
            </div>
        </section>
    );
}
export default Contact;