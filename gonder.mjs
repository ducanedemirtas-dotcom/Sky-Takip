// Her sabah GitHub tarafından çalıştırılır: bugünün ve yarının işlerini iki kullanıcıya bildirir.
import admin from 'firebase-admin';

const APP_URL = process.env.APP_URL || '';
admin.initializeApp({credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA))});
const db = admin.firestore();

const gun = d => new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit'}).format(d);
const bugun = gun(new Date()), yarin = gun(new Date(Date.now() + 864e5));

const sekmeler = Object.fromEntries((await db.collection('sekmeler').get()).docs.map(d => [d.id, d.data()]));
const kayitlar = (await db.collection('kayitlar').where('tarih', 'in', [bugun, yarin]).get()).docs.map(d => d.data())
  .filter(k => ['takvim', 'aksiyon'].includes(sekmeler[k.sekmeId]?.tur) && !k.tamam);

if (!kayitlar.length) { console.log('Bugün ve yarın için kayıt yok.'); process.exit(0); }

const satir = k => `• ${k.ad} (${sekmeler[k.sekmeId]?.ad || ''}${k.saat ? ', ' + k.saat : ''})`;
const b = kayitlar.filter(k => k.tarih === bugun), y = kayitlar.filter(k => k.tarih === yarin);
const govde = [b.length ? 'Bugün:\n' + b.map(satir).join('\n') : '', y.length ? 'Yarın:\n' + y.map(satir).join('\n') : ''].filter(Boolean).join('\n');
const baslik = `SKY Takip · ${b.length ? b.length + ' bugün' : ''}${b.length && y.length ? ', ' : ''}${y.length ? y.length + ' yarın' : ''}`;

const tokenDocs = (await db.collection('tokenlar').get()).docs;
for (const d of tokenDocs) {
  const tokens = d.data().tokens || [];
  if (!tokens.length) continue;
  const r = await admin.messaging().sendEachForMulticast({
    tokens,
    notification: {title: baslik, body: govde.slice(0, 900)},
    webpush: {notification: {icon: APP_URL + 'icon-192.png', tag: 'sky-' + bugun}, fcmOptions: APP_URL ? {link: APP_URL} : undefined}
  });
  const olu = r.responses.map((x, i) => !x.success && /not-registered|invalid-registration/.test(x.error?.code || '') ? tokens[i] : null).filter(Boolean);
  if (olu.length) await d.ref.update({tokens: admin.firestore.FieldValue.arrayRemove(...olu)});
  console.log(`${d.data().email}: ${r.successCount} gönderildi, ${r.failureCount} başarısız`);
}
