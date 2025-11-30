import { Link } from 'react-router-dom';
import '../App.css';
import logo from '../images/smartnation.png';
import facebook from '../images/facebook.png';
import linkedin from '../images/linkedin.png';

const Contact = () =>{
  return (
    <div>
        <header class="header">
            <nav class="nav">
                <div class="nav-header">
                    <div class="logo">
                        <img src={logo} alt="smart nation"/>
                        <h3>smart nation</h3>
                    </div>
                    <div class="hamburger" id="hamburger"></div>
                </div>
                <div class="links" id="nav-links">
                    <Link to="/">Accueil</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact" className='active'>Contact</Link>
                </div>
            </nav>
        </header>

        <section class="contact-hero">
            <div class="container centered">
                <h1>Entrons en contact</h1>
                <p class="max-width">
                    Une question ? Une collaboration ? Une idée de projet ?  
                    Notre équipe est là pour te répondre et t’accompagner.
                </p>
            </div>
        </section>
        <main>
            <div>

                <section class="section bg-contact-pattern">
                    <div class="container">

                        <div class="contact-wrapper">

                            <div class="contact-info glass">
                                <h2>Nos informations</h2>
                                <p>📍 Lomé, Togo</p>
                                <p>📧 contact@smartnation.tg</p>
                                <p>📞 +229 99 99 99 99</p>

                                <h3>Horaires</h3>
                                <p>Lun – Sam : 9h – 20h</p>

                                <h3>Réseaux</h3>
                                <div class="socials">
                                    <a href="#" class="social-link">
                                        <img src={facebook} alt="Facebook"/>
                                    </a>
                                    <a href="#" class="social-link">
                                        <img src={linkedin} alt="LinkedIn"/>
                                    </a>
                                </div>

                            </div>
                            <div class="contact-form-card glass">
                                <h2>Écris-nous</h2>
                                <form class="contact-form">
                                    <input type="text" placeholder="Votre nom" required/>
                                    <input type="email" placeholder="Votre email" required/>
                                    <input type="text" placeholder="Sujet" required/>
                                    <textarea placeholder="Votre message..." required></textarea>

                                    <button type="submit">Envoyer le message</button>
                                </form>
                            </div>

                        </div>

                    </div>
                </section>
            </div>
        </main>
        <footer class="footer">
            © 2025 smart nation — Tous droits réservés.
        </footer>
    </div>
  );
}

export default Contact;
