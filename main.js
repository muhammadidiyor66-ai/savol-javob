// Boolean1. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni musbat".
let son = -55;
son = Boolean(son);
console.log(son);
console.log();
// Boolean2. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni toq son".
let son2 = 79;
son2 = Boolean(son2);
console.log(son2);
console.log();
// Boolean3. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A>2 va B <=3".
let son3 = 2.5;
let son4 = 6;
son3 = Boolean(son3);
son4 = Boolean(son4);
console.log(son3, son4);
console.log();
// Boolean4. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A <= B <= C"
let son5 = 10;
let son6 = 20;
let son7 = 30;
son5 = Boolean(son5);
son6 = Boolean(son6);
son7 = Boolean(son7);
console.log(son5, son6, son7);
console.log();
// Boolean5. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarining har ikkalasi ham yoki toq son yoki juft son".
let son8 = prompt("5-savol uchun bitta raqam kiriting'1 dan tepa taqam':");
let son9 = prompt("5-savol uchun yana bitta raqam kiriting'1 dan tepa taqam':");
son8 = Number(son8);
son9 = Number(son9);
son8 = Boolean(son8);
son9 = Boolean(son9);
console.log(son8, son9);
console.log();
// Boolean6. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlarning hech bo'lmaganda bittasi musbat".
let raqam = prompt("6-savol uchun bitta raqam kiriting:");
let raqam1 = prompt("6-savol uchun yana bitta raqam kiriting");
let raqam2 = prompt("6-savol uchun yana bitta raqam kiriting");
raqam = Number(raqam);
raqam2 = Number(raqam2);
raqam1 = Number(raqam1);
raqam = Boolean(raqam);
raqam1 = Boolean(raqam1);
raqam2 = Boolean(raqam2);
console.log(raqam, raqam1, raqam2);
console.log();
// Boolean7. Uch xonali son berilgan. Jumlani rostlikka tekshiring: вЂњUshbu sonning barcha raqamlari har xil".
let javob = prompt("7-savol uchun uch xonlai son kiriting:");
n = parseInt(javob);
javob = Number(javob);
let a = Math.floor(n / 100);
let b = Math.floor((n / 10) % 10);
let c = n % 10;
let natija = a !== b && b !== c && c !== a;
natija = Boolean(natija);
console.log(natija);
console.log();
// Boolean8. Jumlani rostlikka tekshiring: "Berilgan uchta butun sonlarning hech bo'lmaganda 2 tasi bir biriga teng".
let javob2 = prompt("8-savol uchun ch xonlai son yana kiriting:");
javob2 = Number(javob2);
n2 = parseInt(javob2);
javob2 = Number(javob2);
let a2 = Math.floor(n2 / 100);
let b2 = Math.floor((n2 / 10) % 10);
let c2 = n2 % 10;
let natija2 = a2 !== b2 && b2 !== c2 && (c2 = a2);
natija2 = Boolean(natija2);
console.log(natija2);
console.log();
// Boolean9. Shaxmat doskasining ikkita turli (x1, y1), (x2, y2) koordinalari berilgan (1-8 oraliqda yotuvchi butun sonlar). Jumlani rostlikka tekshiring: "Farzin bir yurishda bir maydondan ikkinchisiga o'ta oladi".
let x1 = 3;
let x2 = 2;
let y1 = 5;
let y2 = 4;
jabobi = x1 === x2 || y1 === y2 || Math.abs(x1 - x2) === Math.abs(y1 - y2);
console.log(jabobi);
console.log();
// Boolean1. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni juft sonвЂќ.
let uyga = 93849382;
uyga = Boolean(uyga);
console.log(uyga);
console.log();
// Boolean2. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring:
// "A >= 0 yoki B <-2"
let raqam3 = 4;
let raqam4 = -3;
natija3 = raqam3 >= 0 || raqam4 < -2;
natija3 = Boolean(natija3);
console.log(natija3);
console.log();
// Boolean3. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "B soni A va C sonlari orasida yotadi".
let A = 837;
let B = 923;
let C = 645;
natija4 = Boolean(A, B, C);
console.log(natija4);
console.log();
// Boolean4. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlari toq sonlar".
let raqam5 = 873;
let raqam6 = 871;
natija5 = Boolean(raqam5, raqam6);
console.log(natija5);
console.log();
// Boolean5. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning hech bo'lmaganda bittasi toq son".
let raqam7 = 147;
let raqam8 = 258;
natija6 = Boolean(raqam7, raqam8);
console.log(natija6);
console.log();
// Boolean6. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning faqat bittasi toq son".
let raqam9 = 963;
let raqam10 = 742;
natija7 = Boolean(raqam9, raqam10);
console.log(natija7);
console.log();
// Boolean7. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlarning har biri musbat".
let raqam11 = 321;
let raqam12 = 456;
let raqam13 = 987;
natija8 = Boolean(raqam11, raqam12, raqam13);
console.log(natija8);
console.log();
// Boolean8. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlaridan faqat bittasi musbat son".
let raqam14 = -789;
let raqam15 = 654;
let raqam16 = -123;
natija9 = Boolean(raqam14, raqam15, raqam16);
console.log(natija9);
console.log();
// Boolean9. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlardan faqat ikkitasi musbat son".
let raqam17 = 985;
let raqam18 = 745;
let raqam19 = -2648;
natija10 = Boolean(raqam17, raqam18, raqam19);
console.log(natija10);
console.log();
// Boolean10. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son ikki xonali juft son".
let raqam20 = 58;
raqam20 = Boolean(raqam20);
console.log(raqam20);
console.log();
// Boolean11. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son uch xonali toq".
let raqam21 = 573;
raqam21 = Boolean(raqam21);
console.log(raqam21);
console.log();
// Boolean12. Jumlani rostlikka tekshiring: "Berilgan uchta butun sonlarning hech bo'lmaganda bir jufti o'zaro qarama-qarshi".
let raqam22 = 99;
let raqam23 = -99;
let raqam24 = 100;
natija11 = Boolean(raqam22, raqam23, raqam24);
console.log(natija11);
console.log();
// Boolean13. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "вЂњ"Ushbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan".
let raqam25 = 678;
raqam25 = Boolean(raqam25);
console.log(raqam25);
console.log();
// Boolean14. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan yoki kamayuvchi ketma-ketlikka ega".
let raqam26 = 543;
raqam26 = Boolean(raqam26);
console.log(raqam26);
console.log();
// // Boolean15. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonni chapdan o'qiganda ham, o'ngdan o'qiganda ham bir xil".
let raqam27 = 777;
raqam27 = Boolean(raqam27);
console.log(raqam27);
console.log();
