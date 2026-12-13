# Görev Yönetim API’si — Proje Tanıtım Dokümanı

*Node.js · Express · REST API — Sürüm 1.0 — 17 Kasım 2026*

## 1. Projenin Amacı

Görev Yönetim API’si, bir ekibin işlerini **görev** olarak kaydetmesini, her görevi bir kişiye atamasını ve görevin **durumunu** (bekliyor / tamamlandı) takip etmesini sağlayan bir REST servisidir. Proje, kısa sürede çalışan ve Postman ile kolayca denenebilen bir arka uç (backend) örneği olarak tasarlanmıştır; bu nedenle veritabanı yerine verileri bir JSON dosyasında tutar.

Başlıca hedefler:

- Görev ekleme, listeleme, detay görme, güncelleme ve silme (CRUD)
- Görevi bir kişiye atama ve durumunu takip etme
- Filtreleme, sıralama, anahtar kelimeyle arama ve sayfalama
- Tamamlanan / bekleyen görevler ve genel özet için raporlar
- Gelen her isteğin (zaman, metot, adres) loglanması

## 2. Kullanım Senaryosu

Bir yazılım ekibinde proje yöneticisi, işleri Postman (ya da ileride bir arayüz) üzerinden API’ye girer. Örnek bir akış:

| Adım | İstek | Sonuç |
| --- | --- | --- |
| 1 | Yönetici “Backend API geliştirme” görevini Musa’ya atayarak oluşturur: `POST /api/tasks` | Görev `pending` durumunda kaydedilir; sunucu `id` ve `createdAt` üretir |
| 2 | Musa kendi işlerini listeler: `GET /api/tasks/assignee/musa` | Musa’ya atanmış görevler sayfalı olarak döner |
| 3 | Yönetici konuyla ilgili işleri arar: `GET /api/tasks/search?keyword=backend` | Başlığında veya açıklamasında “backend” geçen görevler gelir |
| 4 | Musa işi bitirince görev güncellenir: `PUT /api/tasks/{id}` (`status: completed`) | Görev tamamlandı olarak işaretlenir |
| 5 | Yönetici bekleyenleri görür: `GET /api/reports/pending` | Tamamlanmamış görevler, en acil olan başta |
| 6 | Toplantı öncesi genel durum: `GET /api/reports/summary` | Toplam görev, durum ve öncelik dağılımı, tamamlanma oranı, kişi başı iş yükü |

## 3. Sistem Özeti

**Teknoloji:** Node.js, Express 4 (REST), JSON dosyası ile veri saklama (`src/data/tasks.json`), geliştirme sırasında otomatik yeniden başlatma için nodemon.

**İstek akışı:** `logger → route → (validateTask) → JSON dosyası → JSON yanıt`

| Katman | Konum | Görevi |
| --- | --- | --- |
| Rotalar | `src/routes` | Uç noktalar ve işleyicileri (`taskRoutes`, `reportRoutes`) |
| Ara katman | `src/middleware` | `logger`: her isteği kaydeder; `validateTask`: görev verisini doğrular |
| Model | `src/models/Task.js` | Görev alanlarını tanımlar, varsayılan durumu (`pending`) atar |
| Filtreler | `src/filters` | Filtreleme, sıralama, arama, sayfalama |
| Yardımcılar | `src/utils/fileHelper.js` | JSON dosyasını okuma ve yazma |
| Veri | `src/data/tasks.json` | Görevlerin saklandığı dosya |

**Görev alanları**

| Alan | Kural |
| --- | --- |
| `title` | Zorunlu, boş olamaz, en fazla 150 karakter |
| `description` | Zorunlu, boş olamaz, en fazla 2000 karakter |
| `priority` | Zorunlu: `low`, `medium`, `high` |
| `assignee` | Zorunlu, boş olamaz (kişi adı, ör. `Musa`) |
| `status` | İsteğe bağlı: `pending` (varsayılan), `completed` |
| `id`, `createdAt` | Sunucu tarafından üretilir |

**Uç noktalar** (temel adres: `http://localhost:3000/api`)

| Metot | Adres | Açıklama |
| --- | --- | --- |
| POST | `/tasks` | Görev oluşturur |
| GET | `/tasks` | Listeler; `status`, `priority` filtreleri, `sort=priority` veya `sort=createdAt`, `page`, `limit` |
| GET | `/tasks/search?keyword=` | Başlık ve açıklamada arar |
| GET | `/tasks/assignee/{ad}` | Bir kişiye atanmış görevleri listeler |
| GET | `/tasks/{id}` | Görev detayı |
| PUT | `/tasks/{id}` | Görevi günceller |
| DELETE | `/tasks/{id}` | Görevi siler |
| GET | `/reports/completed` | Tamamlanan görevler |
| GET | `/reports/pending` | Bekleyen görevler, en acil olan başta |
| GET | `/reports/summary` | Genel özet ve kişi başı iş yükü |
| GET | `/health` | Servis ayakta mı kontrolü |

**Hata yönetimi:** Doğrulama hatalarında `400` döner ve tüm hatalar tek seferde `errors` listesinde gelir. Olmayan bir görev istendiğinde `404` döner.

## 4. Bilinen Sınırlar ve Sonraki Adımlar

- JSON dosyası test ve küçük ölçek içindir; gerçek kullanımda bir veritabanına (ör. PostgreSQL, MongoDB) geçilmelidir.
- Kimlik doğrulama yoktur; herkes tüm görevleri görebilir ve değiştirebilir.
- Atanan kişi serbest metindir; ayrı bir kullanıcı tablosu bulunmaz.
- Otomatik test (birim / entegrasyon) henüz yazılmamıştır.
