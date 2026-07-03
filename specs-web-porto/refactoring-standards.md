# Refactoring Standards — web-porto

> **Mengapa:** Refactoring memperbaiki struktur internal kode tanpa mengubah perilaku eksternalnya. Investasi ini menjaga kode tetap sehat, mudah diuji, dan mudah dipelihara dalam jangka panjang.

## 1. Single Responsibility Principle (SRP)

> Prinsip SOLID dari Robert C. Martin: sebuah kelas atau fungsi seharusnya hanya memiliki satu alasan untuk berubah.

Fungsi yang mengerjakan terlalu banyak hal (validasi + kalkulasi + penyimpanan sekaligus) sangat rapuh dan sulit dipelihara. Pecah menjadi komponen kecil yang terfokus.

### Contoh

```python
# ❌ Sebelum: fungsi serabutan — melanggar SRP
def process_user_data(user_input: dict) -> dict:
    # Validasi
    if len(user_input.get("email", "")) < 5:
        raise ValueError("Email tidak valid")
    if user_input.get("age", 0) < 17:
        raise ValueError("Usia minimal 17 tahun")

    # Kalkulasi
    discount = 0
    if user_input.get("loyalty") == "gold":
        discount = 0.2
    elif user_input.get("loyalty") == "silver":
        discount = 0.1

    result = {**user_input, "discount": discount}

    # Penyimpanan
    db.save(result)
    return result

# ✅ Sesudah: dipisah per tanggung jawab
class UserValidator:
    @staticmethod
    def validate(data: dict) -> None:
        if len(data.get("email", "")) < 5:
            raise ValueError("Email tidak valid")
        if data.get("age", 0) < 17:
            raise ValueError("Usia minimal 17 tahun")

class DiscountCalculator:
    @staticmethod
    def calculate(loyalty_tier: str) -> float:
        tiers = {"gold": 0.2, "silver": 0.1}
        return tiers.get(loyalty_tier, 0.0)

class UserRepository:
    @staticmethod
    def save(data: dict) -> dict:
        db.save(data)
        return data

class UserService:
    def __init__(self):
        self.validator = UserValidator()
        self.calculator = DiscountCalculator()
        self.repository = UserRepository()

    def process(self, user_input: dict) -> dict:
        self.validator.validate(user_input)
        discount = self.calculator.calculate(user_input.get("loyalty", ""))
        result = {**user_input, "discount": discount}
        return self.repository.save(result)
```

### Prompt untuk OpenCode
"Anda dapat meminta OpenCode menerapkan SRP dengan prompt seperti ini:"

> *"Tinjau fungsi berikut dan terapkan Single Responsibility Principle. Pecah fungsi ini menjadi beberapa fungsi kecil agar setiap bagian hanya mengemban satu tugas spesifik (misalnya: pisahkan logika validasi dari logika penyimpanan data)."*

## 2. Intention-Revealing Names

> Nama variabel harus mengungkapkan niat (intention-revealing names) — diadaptasi dari Clean Code oleh Robert C. Martin. Kode adalah sarana komunikasi antarmanusia, bukan sekadar instruksi mesin.

Nama abstrak seperti `x`, `data1`, atau `temp` memaksa pembaca menghafal konteks. Ganti dengan nama yang mencerminkan tujuan.

### Contoh

```python
# ❌ Sebelum: nama tidak bermakna
def calc(d):
    t = 0
    for i in d:
        t += i * 1.1
    return t

# ✅ Sesudah: nama deskriptif
def calculate_total_with_tax(order_amounts: list[float]) -> float:
    TAX_RATE = 1.1
    total = 0
    for amount in order_amounts:
        total += amount * TAX_RATE
    return total
```

| ❌ Hindari | ✅ Gunakan | Alasan |
|-----------|-----------|--------|
| `x` | `days` | `x` tidak menjelaskan apa yang diukur |
| `data1` | `activeUserAccounts` | `data1` ambigu; akun pengguna apa? |
| `temp` | `formattedDate` | `temp` tidak memberi petunjuk isi |
| `flag` | `isVerified` | `flag` boolean tidak jelas artinya |
| `list` | `orderItems` | `list` tidak menjelaskan isi koleksi |
| `func` | `validateEmail` | `func` tidak menjelaskan perilaku |

### Prompt untuk OpenCode
> *"Analisis kode ini dan perbaiki penamaan variabel agar lebih deskriptif sesuai prinsip Clean Code. Ubah nama variabel yang ambigu menjadi nama yang mencerminkan tujuannya, misalnya ganti `d` menjadi `days` atau `list` menjadi `activeUserAccounts`."*

## 3. Code Smells — Wajib Direfactor

| Code Smell | Tanda | Solusi |
|-----------|-------|--------|
| **Long Method** | Fungsi >30 baris | Extract ke sub-fungsi |
| **Duplicate Code** | Blok yang sama di >2 tempat | Extract ke fungsi bersama |
| **Large Class** | Class >200 baris | Pecah per tanggung jawab (SRP) |
| **Long Parameter List** | >4 parameter | Bungkus ke objek/koleksi |
| **Switch/If Chains** | If-elif >3 level | Gunakan polymorphism / strategy pattern |
| **Feature Envy** | Method lebih banyak akses data class lain | Pindahkan method ke class yang tepat |
| **Shotgun Surgery** | Satu perubahan membutuhkan edit di banyak file | Consolidate — kumpulkan logic yang sering berubah bareng |

### Prompt untuk OpenCode
> *"Identifikasi code smells dalam kode ini dan refactor sesuai prinsip desain. Fokus pada [Long Method / Duplicate Code / Large Class / dll]. Berikan hasil sebelum dan sesudah."*

## 4. Workflow Refactoring dengan OpenCode

Untuk sesi refactoring yang efektif, ikuti langkah-langkah ini:

1. **Pastikan ada test** sebelum refactor — jalankan test suite dulu
2. **Refactor dalam langkah kecil** — jangan ubah banyak hal sekaligus
3. **Jalankan test setelah setiap langkah** — pastikan tidak ada yang rusak
4. **Commit setiap perubahan kecil** — memudahkan rollback jika ada masalah

> ⚠️ **Peringatan:** Refactoring mengubah struktur internal — jangan pernah mengubah perilaku eksternal. Jika ada test yang berubah hasilnya, Anda telah mengubah perilaku, bukan refactoring. Kembalikan perubahan dan evaluasi ulang.

> ⚠️ **Keamanan:** Jangan sertakan kunci API, password, atau token akses dalam contoh kode refactoring.


Backend RAG multi-bot sudah running di https://ragta.aldozeno.my.id.

Cara pakai:
POST https://ragta.aldozeno.my.id/api/{bot_type}/chat/stream
Headers: Content-Type: application/json, x-api-key: <secret>
Body: {"query": "pertanyaan..."}
Response: SSE stream
API_SECRET=25ec217201c1395dad95332fc94617c58c71ea7b51a9a7fa3e42dcbd2a227626
bot_type tersedia: scada (asisten SCADA), portfolio (asisten CV).

Balikannya event data: {"token": "..."} — parsing sama kayak SSE biasa.
Ada juga event data: {"notice": "..."} (fallback) dan data: {"meta": {...}}.

Dokumentasi lengkap: docs/setup-prompt.md dan CLAUDE.md.