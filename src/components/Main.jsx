import { useState } from "react";
import { shortenUrl, getOriginalUrl } from "../services/api";
import './Main.css';
import Navbar from "./Navbar";

const Main = () => {
    const [longUrl, setLongUrl] = useState('');
    const [shortUrl, setShortUrl] = useState('');
    const [shortCode, setShortCode] = useState('');
    const [originalUrl, setOriginalUrl] = useState('');

    const handleShorten = async (e) => {
        e.preventDefault();
        try {
            const data = await shortenUrl(longUrl);
            setShortUrl(data.shortUrl || 'Respuesta inesperada');
        } catch (error) {
            console.error('Error acortando URL:', error);
            setShortUrl('Error al acortar');
        }
    };

    const handleResolve = async (e) => {
        e.preventDefault();
        try {
            const data = await getOriginalUrl(shortCode);
            setOriginalUrl(data.longUrl || 'Respuesta inesperada');
            window.open(data.longUrl, '_blank');
        } catch (error) {
            console.error('Error obteniendo URL original:', error);
            setOriginalUrl('Error al obtener URL original');
        }
    };

    return (
        <div className="main-container">
            <Navbar />
            <section>
                <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', borderRadius: '8px' }}>
                    <h2>🔗 Acortar URL</h2>
                    <form onSubmit={handleShorten}>
                        <input
                            type="text"
                            value={longUrl}
                            onChange={(e) => setLongUrl(e.target.value)}
                            placeholder="Ingresa la URL larga"
                            style={{ width: '300px', color: '#E5E7EB' }}/>
                        <button type="submit">Acortar</button>
                    </form>
                    <div className="container-url">
                        
                        {shortUrl && <p>URL corta: <strong>{shortUrl}</strong></p>}
                    </div>

                    <hr/>

                    <h2>🔍 Obtener URL original</h2>
                    <form onSubmit={handleResolve}>
                        <input
                            type="text"
                            value={shortCode}
                            onChange={(e) => setShortCode(e.target.value)}
                            placeholder="Ingresa la URL corta"
                            style={{ width: '300px' }}/>
                        <button type="submit">Obtener URL original</button>
                    </form>
                    <div className="container-url">
                        {originalUrl && <p>URL original: <strong>{originalUrl}</strong></p>}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Main;