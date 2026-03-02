// Boolean1
let A1 = 10;
let res1 = A1 % 2 === 0;

// Boolean2
let A2 = 5, B2 = -3;
let res2 = A2 >= 0 || B2 < -2;

// Boolean3
let A3 = 2, B3 = 5, C3 = 8;
let res3 = (B3 > A3 && B3 < C3) || (B3 < A3 && B3 > C3);

// Boolean4
let A4 = 3, B4 = 7;
let res4 = A4 % 2 !== 0 && B4 % 2 !== 0;

// Boolean5
let A5 = 4, B5 = 5;
let res5 = A5 % 2 !== 0 || B5 % 2 !== 0;

// Boolean6
let A6 = 4, B6 = 5;
let res6 = (A6 % 2 !== 0 && B6 % 2 === 0) || (A6 % 2 === 0 && B6 % 2 !== 0);

// Boolean7
let A7 = 1, B7 = 5, C7 = 9;
let res7 = A7 > 0 && B7 > 0 && C7 > 0;

// Boolean8
let A8 = 4, B8 = -2, C8 = -5;
let res8 = (A8 > 0 && B8 <= 0 && C8 <= 0) || 
           (A8 <= 0 && B8 > 0 && C8 <= 0) || 
           (A8 <= 0 && B8 <= 0 && C8 > 0);

// Boolean9
let A9 = 4, B9 = 2, C9 = -5;
let res9 = (A9 > 0 && B9 > 0 && C9 <= 0) || 
           (A9 > 0 && B9 <= 0 && C9 > 0) || 
           (A9 <= 0 && B9 > 0 && C9 > 0);

// Boolean10
let num10 = 24;
let res10 = num10 >= 10 && num10 <= 99 && num10 % 2 === 0;

// Boolean11
let num11 = 123;
let res11 = num11 >= 100 && num11 <= 999 && num11 % 2 !== 0;

// Boolean12
let A12 = 5, B12 = -5, C12 = 10;
let res12 = (A12 === -B12) || (A12 === -C12) || (B12 === -C12);

// Boolean13
let num13 = 123;
let d1_13 = Math.floor(num13 / 100);
let d2_13 = Math.floor((num13 / 10) % 10);
let d3_13 = num13 % 10;
let res13 = d1_13 < d2_13 && d2_13 < d3_13;

// Boolean14
let num14 = 321;
let d1_14 = Math.floor(num14 / 100);
let d2_14 = Math.floor((num14 / 10) % 10);
let d3_14 = num14 % 10;
let res14 = (d1_14 < d2_14 && d2_14 < d3_14) || (d1_14 > d2_14 && d2_14 > d3_14);

// Boolean15
let num15 = 121;
let d1_15 = Math.floor(num15 / 100);
let d3_15 = num15 % 10;
let res15 = d1_15 === d3_15;