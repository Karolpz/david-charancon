import React from 'react'
import Portrait from '/images/portrait-david-charancon.webp'
import Button from '../../components/Button'

const Hero = () => {
    return (
        <section className="hero" id='about'>
            <div className="row">
                <img src={Portrait} alt="Portrait de David Charancon" className="hero__portrait" />
                <div className="col">
                    <h1 className='hero__title'>DAVID CHARANÇON, RÉALISATEUR, SCÉNARISTE & MON<span>TEUR</span></h1>
                    <p className='hero__text'>Bonjour, je m’appelle David, j’ai 29 ans, et j’écris, réalise, et monte des films. Ce qui m’anime, c’est de raconter des histoires qui touchent, qui remuent, qui font écho à ce qu’on vit — de près ou de loin. J’aime aller explorer cette frontière à la fois fine et pourtant immense entre la réalité et le rêve. Je crois profondément au pouvoir du cinéma pour créer du lien, pour faire voir le monde autrement, pour mettre en lumière ce qu’on tait, ce qu’on ressent, ce qu’on rêve. Je travaille autant sur des thématiques touchant à la période adolescente, ma période de prédilection, qu’à des thématiques plus horrifiques ou dramatiques, aimant combiner plusieurs genres pour en tirer un résultat inédit. À chaque fois, j’essaie de capter quelque chose de vrai, d’intime, de juste. Ce qui m’importe, ce n’est pas seulement de faire de belles images, mais c’est de transmettre une émotion. Quelque chose qui reste après le générique, après la sortie de salle. Je ne veux pas donner des réponses, mais poser des questions, qui sauront peut-être raisonner en toi. Merci d’être là, de prendre le temps de découvrir mon univers. Si mon regard te parle, si tu veux collaborer, discuter, ou juste partager une idée : je suis toujours partant pour échanger.<br /> À bientôt,<br /> David</p>
                    <a href='/CV-David-Charancon.pdf' target='_blank' rel='noreferrer'>
                    <Button text='Mon CV' />
                    </a>
                </div>  
            </div>
        </section>
    )
}

export default Hero