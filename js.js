
        //  Kodingan ini adalah JavaScript yang berfungsi untuk menunggu seluruh HTML pada halaman selesai dimuat, lalu menjalankan kode yang ada di dalamnya. Kodingan ini memastikan script berjalan setelah halaman web siap
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Kodingan ini mengambil elemen-elemen HTML berdasarkan id dan class, supaya: display → bisa diubah isinya, statusImage → bisa diganti gambarnya, buttons → bisa diberikan event klik satu per satu 
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Kode ini menyimpan tiga gambar status (normal, sukses, error) dalam tiga variabel supaya gambarnya bisa diganti secara dinamis lewat JavaScript.
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Fungsi changeImage(state) digunakan untuk mengganti gambar status kalkulator menjadi Sukses, Error, atau kembali ke Normal, tergantung nilai state yang diberikan
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Jelaskan Kodingan ini apa 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              clearDisplay() adalah fungsi untuk mereset kalkulator: layar dikosongkan dan gambar status kembali ke mode normal
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Fungsi ini digunakan untuk menghapus angka/karakter paling belakang pada tampilan kalkulator, mirip tombol Backspace.
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Fungsi appendToDisplay(value) digunakan untuk memasukkan angka atau simbol ke layar kalkulator setiap kali tombol ditekan. Mirip seperti ketika kita menulis angka satu per satu pada kalkulator.
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Fungsi ini nantinya berfungsi untuk: Menghitung hasil dari operasi matematika yang telah diketik di layar kalkulator. Biasanya fungsi ini akan membaca isi display, lalu memprosesnya (misalnya menggunakan eval() atau metode perhitungan lain), dan menampilkan hasilnya kembali.
             */
            function calculateResult() {
                //  Kode ini mencegah kalkulator melakukan perhitungan ketika layar kosong. Jika kosong: Gambar status berubah menjadi Error, Layar menampilkan "Kosong!", Sehingga kalkulator terlihat informative dan tidak error. 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Jika layar kosong, maka: Tampilkan pesan "Kosong!", Ubah gambar menjadi Error, Tunggu 1,5 detik, lalu layar kembali normal, Stop proses perhitungan, Tujuannya agar kalkulator tetap aman, tidak error, dan user paham situasinya.
                    setTimeout(clearDisplay, 1500);
                    return;
                }
				
				// try dipakai untuk mencoba menjalankan perhitungan, dan jika terjadi kesalahan (misalnya input salah), kita akan menanganinya dengan catch.
                try {
                    // Baris ini bertugas menghitung rumus matematika yang sudah diketik oleh pengguna, dan menyimpan hasilnya ke variabel result.
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Baris .replace(/%/g, '/100') berfungsi untuk mengubah simbol % menjadi pembagian 100 supaya kalkulator dapat menghitung persentase dengan benar.
                    ); 
                    
                    // Kode ini memastikan hasil perhitungan valid dahulu. Jika valid → hasil ditampilkan ke layar kalkulator.
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Baris ini memanggil fungsi changeImage dengan parameter 'success'. Artinya, gambar status kalkulator diubah menjadi gambar sukses karena hasil perhitungannya valid dan tidak terjadi error.
				// Menangani perhitungan yang tidak valid dengan cara memunculkan error.
                } else {
                        throw new Error("Hasil tidak valid");
                    }

				// Menampilkan tulisan “Error” di layar jika terjadi masalah sehingga kalkulator tetap aman dan informatif.
                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Baris kode ini menampilkan status error ke pengguna, lalu menghapus layar secara otomatis setelah 1,5 detik agar kalkulator kembali siap digunakan.
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Kode ini:Mengambil semua tombol kalkulator, Memberikan fungsi klik pada masing-masing tombol, Menangkap nilai yang dikandung tombol (misalnya angka, operasi, clear, dll.)
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Kode switch(value) digunakan untuk mengatur aksi sesuai tombol yang ditekan, dan case 'C' adalah kondisi ketika tombol Clear ditekan, di mana biasanya layar kalkulator akan dikosongkan.
                    switch(value) {
                        case 'C':
                            //  clearDisplay();	Kosongkan layar kalkulator & reset gambar. break;	Stop di case ini, jangan lanjut ke case lain. case 'DEL':	Menandakan tindakan untuk tombol hapus karakter 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  deleteLastChar();	Menghapus satu karakter terakhir pada tampilan kalkulator. break;	Menghentikan proses case 'DEL' agar tidak lanjut ke case lain. case '=':	Menangani tombol = yang berfungsi untuk menghitung hasil
                            deleteLastChar();
                            break;
                        case '=':
                            //  calculateResult();	Menghitung hasil ketika tombol = ditekan. break;	Stop eksekusi case ini. default:	Menangani tombol lain selain C, DEL, dan = (misalnya angka & operator)
                            calculateResult();
                            break;
                        default:
                            //  Bagian ini memastikan kalau setelah perhitungan selesai, kalkulator tidak nyambung ke hasil sebelumnya saat kita memasukkan angka baru. Jadi hasil lama dihapus dulu, lalu input baru ditampilkan.
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Kode ini membuat kalkulator dapat dioperasikan menggunakan keyboard, dengan fungsi: Tombol Keyboard	Aksi, Angka & Operator	Menambahkan ke layar kalkulator, Enter atau =	Menghitung hasil, Backspace	Menghapus 1 karakter terakhir, Escape atau C	Menghapus seluruh layar 
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
   