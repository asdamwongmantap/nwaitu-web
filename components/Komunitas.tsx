import { situs } from '@/lib/situs';
import { IkonWhatsApp } from './IkonMerek';

const MANFAAT = ['Info kajian terbaru', 'Tanya jawab ibadah', 'Pengingat & motivasi harian'];

export default function Komunitas() {
  if (!situs.komunitas) return null;
  return (
    <section className="komunitas" aria-labelledby="judul-komunitas">
      <div className="komunitas-isi">
        <span className="komunitas-lencana">
          <span className="komunitas-titik" aria-hidden="true" />
          Komunitas terbuka · gratis
        </span>
        <h2 id="judul-komunitas">Yuk, gabung komunitas {situs.nama}</h2>
        <p>Tempat ngobrol, berbagi kajian, dan saling mengingatkan dalam kebaikan bersama sesama pengguna.</p>
        <ul className="komunitas-manfaat">
          {MANFAAT.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <a className="komunitas-tombol" href={situs.komunitas} target="_blank" rel="noopener noreferrer">
          <IkonWhatsApp />
          Gabung grup WhatsApp
          <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="komunitas-hias" aria-hidden="true">
        <span className="komunitas-lingkar l1" />
        <span className="komunitas-lingkar l2" />
        <span className="komunitas-wa">
          <IkonWhatsApp />
        </span>
      </div>
    </section>
  );
}
