// 1.選單主項＋次標 , 2.選單次項＋主標 , 3.名稱 , 4.規格 , 5.禮券回收價 , 現金回收價

const laptop = `
Windows 筆電,intel,intel i9,第14代 i9-14XXX,"$22,575","$21,500",
Windows 筆電,intel,intel i9,第13代 i9-13XXX,"$16,275","$15,500",
Windows 筆電,intel,intel i9,第12代 i9-12XXX,"$14,648","$13,950",
Windows 筆電,intel,intel i9,第11代 i9-11XXX,"$12,075","$11,500",
Windows 筆電,intel,intel i9,第10代 i9-10XXX,"$8,925","$8,500",
Windows 筆電,intel,intel i9,第9代 i9-9XXX,"$8,138","$7,750",
Windows 筆電,intel,intel i9,第8代 i9-8XXX,"$7,140","$6,800",
Windows 筆電,intel,intel i9,第7代 i9-7XXX,"$4,253","$4,050",
Windows 筆電,intel,intel i7,第14代 i7-14XXX,"$14,175","$13,500",
Windows 筆電,intel,intel i7,第13代 i7-13XXX,"$12,075","$11,500",
Windows 筆電,intel,intel i7,第12代 i7-12XXX,"$10,290","$9,800",
Windows 筆電,intel,intel i7,第11代 i7-11XXX,"$9,345","$8,900",
Windows 筆電,intel,intel i7,第10代 i7-10XXX,"$7,560","$7,200",
Windows 筆電,intel,intel i7,第9代 i7-9XXX,"$6,353","$6,050",
Windows 筆電,intel,intel i7,第8代 i7-8XXX,"$5,460","$5,200",
Windows 筆電,intel,intel i7,第7代 i7-7XXX,"$3,675","$3,500",
Windows 筆電,intel,intel i7,第6代 i7-6XXX,"$2,678","$2,550",
Windows 筆電,intel,intel i7,第5代 i7-5XXX,$893,$850,
Windows 筆電,intel,intel i7,第4代 i7-4XXX,$105,$100,
Windows 筆電,intel,intel i7,第3代 i7-3XXX,$105,$100,
Windows 筆電,intel,intel i7,第2代 i7-2XXX,$105,$100,
Windows 筆電,intel,intel i7,第1代 i7-1XXX,$105,$100,
Windows 筆電,intel,intel i5,第14代 i5-14XXX,"$11,025","$10,500",
Windows 筆電,intel,intel i5,第13代 i5-13XXX,"$9,450","$9,000",
Windows 筆電,intel,intel i5,第12代 i5-12XXX,"$7,560","$7,200",
Windows 筆電,intel,intel i5,第11代 i5-11XXX,"$5,985","$5,700",
Windows 筆電,intel,intel i5,第10代 i5-10XXX,"$5,250","$5,000",
Windows 筆電,intel,intel i5,第9代 i5-9XXX,"$4,169","$3,970",
Windows 筆電,intel,intel i5,第8代 i5-8XXX,"$3,413","$3,250",
Windows 筆電,intel,intel i5,第7代 i5-7XXX,"$2,468","$2,350",
Windows 筆電,intel,intel i5,第6代 i5-6XXX,"$1,103","$1,050",
Windows 筆電,intel,intel i5,第5代 i5-5XXX,$893,$850,
Windows 筆電,intel,intel i5,第4代 i5-4XXX,$315,$300,
Windows 筆電,intel,intel i5,第3代 i5-3XXX,$315,$300,
Windows 筆電,intel,intel i5,第2代 i5-2XXX,$315,$300,
Windows 筆電,intel,intel i5,第1代 i5-1XXX,$315,$300,
Windows 筆電,intel,intel i3,第14代 i3-14XXX,"$7,350","$7,000",
Windows 筆電,intel,intel i3,第13代 i3-13XXX,"$6,300","$6,000",
Windows 筆電,intel,intel i3,第12代 i3-12XXX,"$5,250","$5,000",
Windows 筆電,intel,intel i3,第11代 i3-11XXX,"$4,778","$4,550",
Windows 筆電,intel,intel i3,第10代 i3-10XXX,"$2,552","$2,430",
Windows 筆電,intel,intel i3,第9代 i3-9XXX,"$1,890","$1,800",
Windows 筆電,intel,intel i3,第8代 i3-8XXX,$945,$900,
Windows 筆電,intel,intel i3,第7代 i3-7XXX,$788,$750,
Windows 筆電,intel,intel i3,第6代 i3-6XXX,$420,$400,
Windows 筆電,intel,intel i3,第5代 i3-5XXX,$315,$300,
Windows 筆電,intel,intel i3,第4代 i3-4XXX,$210,$200,
Windows 筆電,intel,intel i3,第3代 i3-3XXX,$210,$200,
Windows 筆電,intel,intel i3,第2代 i3-2XXX,$210,$200,
Windows 筆電,intel,intel i3,第1代 i3-1XXX,$210,$200,
Windows 筆電,intel,intel Core N,N5XXX,$945,$900,
Windows 筆電,intel,intel Core N,N4XXX,$473,$450,
Windows 筆電,intel,intel Core N,N3XXX,$105,$100,
Windows 筆電,intel,intel Core N,N2XXX,$105,$100,
Windows 筆電,intel,intel Core M,M3-8100Y,$945,$900,
Windows 筆電,intel,intel Core M,M3-7YXX,$735,$700,
Windows 筆電,intel,intel Core M,M7-6YXX,$473,$450,
Windows 筆電,intel,intel Core M,M5-6YXX,$473,$450,
Windows 筆電,intel,intel Core M,M3-6YXX,$473,$450,
Windows 筆電,intel,intel Core M,M-5YXX,$105,$100,
Windows 筆電,AMD,AMD Ryzen 9,R9-7XXX,"$10,185","$9,700",
Windows 筆電,AMD,AMD Ryzen 9,R9-5XXX,"$7,245","$6,900",
Windows 筆電,AMD,AMD Ryzen 9,R9-4XXX,"$5,985","$5,700",
Windows 筆電,AMD,AMD Ryzen 7,R7-7XXX,"$7,875","$7,500",
Windows 筆電,AMD,AMD Ryzen 7,R7-5XXXU,"$3,654","$3,480",
Windows 筆電,AMD,AMD Ryzen 7,R7-5XXXHS,"$4,095","$3,900",
Windows 筆電,AMD,AMD Ryzen 7,R7-5XXXH,"$3,938","$3,750",
Windows 筆電,AMD,AMD Ryzen 7,R7-4XXXU,"$3,182","$3,030",
Windows 筆電,AMD,AMD Ryzen 7,R7-4XXXH,"$3,371","$3,210",
Windows 筆電,AMD,AMD Ryzen 7,R7-3XXX,"$2,993","$2,850",
Windows 筆電,AMD,AMD Ryzen 7,R7-2XXX,"$2,048","$1,950",
Windows 筆電,AMD,AMD Ryzen 5,R5-7XXX,"$5,355","$5,100",
Windows 筆電,AMD,AMD Ryzen 5,R5-5XXXHS,"$3,938","$3,750",
Windows 筆電,AMD,AMD Ryzen 5,R5-5XXXH,"$3,812","$3,630",
Windows 筆電,AMD,AMD Ryzen 5,R5-5XXXU,"$3,182","$3,030",
Windows 筆電,AMD,AMD Ryzen 5,R5-4XXXU,"$2,615","$2,490",
Windows 筆電,AMD,AMD Ryzen 5,R5-4XXXH,"$2,741","$2,610",
Windows 筆電,AMD,AMD Ryzen 5,R5-3XXX,"$2,205","$2,100",
Windows 筆電,AMD,AMD Ryzen 5,R5-2XXX,"$1,607","$1,530",
Windows 筆電,AMD,AMD Ryzen 3,R3-5XXX,"$2,552","$2,430",
Windows 筆電,AMD,AMD Ryzen 3,R3-4XXX,"$2,237","$2,130",
Windows 筆電,AMD,AMD Ryzen 3,R3-3XXX,"$1,922","$1,830",
Windows 筆電,AMD,AMD Ryzen 3,R3-2XXX,"$1,607","$1,530",
Apple,"MacBook Pro 16""","MacBook Pro 16""",M2 Max / 12C38G / 32GB / 1TB (A2780),"$59,850","$57,000",
Apple,"MacBook Pro 16""","MacBook Pro 16""",M2 Pro / 12C19G / 16GB / 1TB (A2780),"$39,900","$38,000",
Apple,"MacBook Pro 16""","MacBook Pro 16""",M2 Pro / 12C19G / 16GB / 512GB (A2780),"$30,450","$29,000",
Apple,"MacBook Pro 16""","MacBook Pro 16""",M1 MAX / 10C32G / 32GB / 1TB (A2485),"$29,925","$28,500",
Apple,"MacBook Pro 16""","MacBook Pro 16""",M1 Pro / 10C16G / 16GB / 1TB (A2485),"$29,925","$28,500",
Apple,"MacBook Pro 16""","MacBook Pro 16""",M1 Pro / 10C16G / 16GB / 512GB (A2485),"$22,050","$21,000",
Apple,"MacBook Pro 16""","MacBook Pro 16""",i9-2.3G / 16GB / 1TB (A2141),"$6,090","$5,800",
Apple,"MacBook Pro 16""","Macbook Pro 16""",i7-2.6G / 16GB / 512GB (A2141),"$3,413","$3,250",
Apple,"Macbook Pro 14""","Macbook Pro 14""",M2 Max / 12C30G / 32GB / 1TB (A2779),"$50,400","$48,000",
Apple,"Macbook Pro 14""","Macbook Pro 14""",M2 Pro / 12C19G / 16GB / 1TB (A2779),"$39,375","$37,500",
Apple,"Macbook Pro 14""","Macbook Pro 14""",M2 Pro / 10C16G / 16GB / 512GB (A2779),"$34,650","$33,000",
Apple,"Macbook Pro 14""","Macbook Pro 14""",M1 Max / 32GB / 2TB,"$32,550","$31,000",
Apple,"Macbook Pro 14""","Macbook Pro 14""",M1 Pro / 10C16G / 16GB / 1TB (A2442),"$27,825","$26,500",
Apple,"Macbook Pro 14""","Macbook Pro 14""",M1 Pro / 10C14G / 16GB / 512GB (A2442),"$25,778","$24,550",
Apple,"Macbook Pro 14""","Macbook Pro 14""",i9-2.3G / 16GB / 512GB (A1990),"$3,413","$3,250",
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7-2.6G / 16GB / 256GB (A1990),"$2,940","$2,800",
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7-2.6G / 16GB / 512GB (A1990),"$3,098","$2,950",
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.2G / 16GB / 256GB (A1990),"$1,943","$1,850",
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.9G / 16GB / 512GB (A1707),"$1,176","$1,120",
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.7G / 16GB / 512GB (A1707),"$1,176","$1,120",
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.6G / 16GB / 256GB (A1707),$893,$850,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.5G / 16GB / 512GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.2G / 16GB / 256GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.5G / 16GB / 512GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.2G / 16GB / 256GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.3G / 16GB / 512GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.0G / 8GB / 256GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.7G / 16GB / 512GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.4G / 8GB / 256GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.6G / 8GB / 512GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.3G / 8GB / 256GB (A1398),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.6G (A1286),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7 2.3G (A1286),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7-2.4G (A1286),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7-2.2G (A1286),$357,$340,
Apple,"Macbook Pro 14""","Macbook Pro 14""",i7-2.0G (A1286),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",M2 / 8C10G / 8GB / 512GB (A2338),"$16,275","$15,500",
Apple,"Macbook Pro 13""","Macbook Pro 13""",M2 / 8C10G / 8GB / 256GB (A2338),"$13,125","$12,500",
Apple,"Macbook Pro 13""","Macbook Pro 13""",M1 / 8C8G / 8GB / 512GB (A2338),"$10,500","$10,000",
Apple,"Macbook Pro 13""","Macbook Pro 13""",M1 / 8C8G / 8GB / 256GB (A2338),"$8,190","$7,800",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 1.4G / 8GB / 512GB (A2289),"$3,045","$2,900",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 1.4G / 8GB / 256GB (A2289),"$1,943","$1,850",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.0G / 16GB / 1TB (A2251),"$4,725","$4,500",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.0G / 16GB / 512GB (A2251),"$3,675","$3,500",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 1.4G / 8GB / 256GB (A1989),"$3,360","$3,200",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.4G / 8GB / 512GB (A1989),"$4,305","$4,100",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.4G / 8GB / 256GB (A1989),"$2,940","$2,800",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.3G / 8GB / 512GB (A1989),"$3,360","$3,200",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.3G / 8GB / 256GB (A1989),"$2,048","$1,950",
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 3.1G / 8GB / 256GB (A1706),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.3G / 8GB / 256GB (A1708),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.3G / 8GB / 128GB (A1708),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.9G / 8GB / 512GB (A1706),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.9G / 8GB / 256GB (A1706),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.0G / 8GB / 256GB (A1708),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.9G / 8GB / 512GB (A1502),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.7G / 8GB / 256GB (A1502),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.7G / 8GB / 128GB (A1502),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.8G / 8GB / 512GB (A1502),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.6G / 8GB / 256GB (A1502),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.6G / 8GB / 128GB (A1502),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.6G / 8GB / 512GB (A1502),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.4G / 8GB / 256GB (A1502),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.4G / 4GB / 128GB (A1502),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.6G / 8GB / 256GB (A1425),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.5G / 8GB / 128GB (A1425),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.5G / 8GB / 256GB (A1425),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5 2.5G / 8GB / 128GB (A1425),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i7-2.9G,$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5-2.5G,$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i7 2.8G (A1278),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5-2.4G (A1278),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i7 2.7G (A1278),$357,$340,
Apple,"Macbook Pro 13""","Macbook Pro 13""",i5-2.3G (A1278),$357,$340,
Apple,"Macbook Air 13""","Macbook Air 13""",M2 / 8C10G / 8GB / 512GB (A2681),"$15,750","$15,000",
Apple,"Macbook Air 13""","Macbook Air 13""",M2 / 8C8G / 8GB / 256GB (A2681),"$14,175","$13,500",
Apple,"Macbook Air 13""","Macbook Air 13""",M1 / 8C8G / 8GB / 512GB (A2337),"$11,445","$10,900",
Apple,"Macbook Air 13""","Macbook Air 13""",M1 / 8C7G / 8GB / 256GB (A2337),"$9,975","$9,500",
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.1G / 8GB / 512GB (A2179),"$3,990","$3,800",
Apple,"Macbook Air 13""","Macbook Air 13""",i3-1.1G / 8GB / 256GB (A2179),"$3,360","$3,200",
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.6G / 8GB / 256GB (A1932),"$3,360","$3,200",
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.6G / 8GB / 128GB (A1932),"$3,150","$3,000",
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.6G / 8GB / 256GB (A1932),"$3,675","$3,500",
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.6G / 8GB / 128GB (A1932),"$1,838","$1,750",
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.8G / 8GB / 256GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.8G / 8GB / 128GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.6G / 8GB / 256GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.6G / 8GB / 128GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.6G / 4GB / 256GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.6G / 4GB / 128GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.4G / 4GB / 256GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.4G / 4GB / 128GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.3G / 4GB / 256GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.3G / 4GB / 128GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.8G / 4GB / 256GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.8G / 4GB / 128GB (A1466),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.7G / 4GB / 256GB (A1369),$179,$170,
Apple,"Macbook Air 13""","Macbook Air 13""",i5-1.7G / 4GB / 128GB (A1369),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.6G / 4GB / 256GB (A1465),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.6G / 4GB / 128GB (A1465),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.4G / 4GB / 256GB (A1465),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.4G / 4GB / 128GB (A1465),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.3G / 4GB / 256GB (A1465),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.3G / 4GB / 128GB (A1465),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.7G / 4GB / 128GB (A1465),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.7G / 4GB / 64GB (A1465),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.6G / 4GB / 128GB (A1370),$179,$170,
Apple,"Macbook Air 11""","Macbook Air 11""",i5-1.6G / 2GB / 64GB (A1370),$179,$170,
`;

const tablet = `
Apple,iPad Pro (M4),iPad Pro 13 inch (M4),2TB,"  27,060 ","  24,600 "
Apple,iPad Pro (M4),iPad Pro 13 inch (M4),1TB,"  22,440 ","  20,400 "
Apple,iPad Pro (M4),iPad Pro 13 inch (M4),512G,"  18,590 ","  16,900 "
Apple,iPad Pro (M4),iPad Pro 13 inch (M4),256G,"  17,380 ","  15,800 "
Apple,iPad Pro (M4),iPad Pro 11 inch (M4),2TB,"  20,900 ","  19,000 "
Apple,iPad Pro (M4),iPad Pro 11 inch (M4),1TB,"  18,480 ","  16,800 "
Apple,iPad Pro (M4),iPad Pro 11 inch (M4),512G,"  17,380 ","  15,800 "
Apple,iPad Pro (M4),iPad Pro 11 inch (M4),256G,"  16,390 ","  14,900 "
Apple,iPad Pro 12.9 inch (6th),iPad Pro 12.9 inch (6th),2TB,"  15,620 ","  14,200 "
Apple,iPad Pro 12.9 inch (6th),iPad Pro 12.9 inch (6th),1TB,"  13,860 ","  12,600 "
Apple,iPad Pro 12.9 inch (6th),iPad Pro 12.9 inch (6th),512G,"  13,310 ","  12,100 "
Apple,iPad Pro 12.9 inch (6th),iPad Pro 12.9 inch (6th),256G,"  12,870 ","  11,700 "
Apple,iPad Pro 12.9 inch (6th),iPad Pro 12.9 inch (6th),128G,"  12,540 ","  11,400 "
Apple,iPad Pro 12.9 inch (5th),iPad Pro 12.9 inch (5th),2TB,"  12,100 ","  11,000 "
Apple,iPad Pro 12.9 inch (5th),iPad Pro 12.9 inch (5th),1TB,"  11,660 ","  10,600 "
Apple,iPad Pro 12.9 inch (5th),iPad Pro 12.9 inch (5th),512G,"  10,780 ","  9,800 "
Apple,iPad Pro 12.9 inch (5th),iPad Pro 12.9 inch (5th),256G,"  10,120 ","  9,200 "
Apple,iPad Pro 12.9 inch (5th),iPad Pro 12.9 inch (5th),128G,"  9,790 ","  8,900 "
Apple,iPad Pro 12.9 inch (4th),iPad Pro 12.9 inch (4th),1TB,"  8,360 ","  7,600 "
Apple,iPad Pro 12.9 inch (4th),iPad Pro 12.9 inch (4th),512G,"  7,920 ","  7,200 "
Apple,iPad Pro 12.9 inch (4th),iPad Pro 12.9 inch (4th),256G,"  7,260 ","  6,600 "
Apple,iPad Pro 12.9 inch (4th),iPad Pro 12.9 inch (4th),128G,"  6,820 ","  6,200 "
Apple,iPad Pro 12.9 inch (3rd),iPad Pro 12.9 inch (3rd),1TB,"  5,610 ","  5,100 "
Apple,iPad Pro 12.9 inch (3rd),iPad Pro 12.9 inch (3rd),512G,"  5,280 ","  4,800 "
Apple,iPad Pro 12.9 inch (3rd),iPad Pro 12.9 inch (3rd),256G,"  4,950 ","  4,500 "
Apple,iPad Pro 12.9 inch (3rd),iPad Pro 12.9 inch (3rd),64G,"  4,180 ","  3,800 "
Apple,iPad Pro 12.9 inch (2nd),iPad Pro 12.9 inch (2nd),512G,"  1,760 ","  1,600 "
Apple,iPad Pro 12.9 inch (2nd),iPad Pro 12.9 inch (2nd),256G,"  1,650 ","  1,500 "
Apple,iPad Pro 12.9 inch (2nd),iPad Pro 12.9 inch (2nd),64G,"  1,210 ","  1,100 "
Apple,iPad Pro 11 inch (4th),iPad Pro 11 inch (4th),2TB,"  13,970 ","  12,700 "
Apple,iPad Pro 11 inch (4th),iPad Pro 11 inch (4th),1TB,"  13,090 ","  11,900 "
Apple,iPad Pro 11 inch (4th),iPad Pro 11 inch (4th),512G,"  12,320 ","  11,200 "
Apple,iPad Pro 11 inch (4th),iPad Pro 11 inch (4th),256G,"  11,770 ","  10,700 "
Apple,iPad Pro 11 inch (4th),iPad Pro 11 inch (4th),128G,"  11,000 ","  10,000 "
Apple,iPad Pro 11 inch (3rd),iPad Pro 11 inch (3rd),2TB,"  11,000 ","  10,000 "
Apple,iPad Pro 11 inch (3rd),iPad Pro 11 inch (3rd),1TB,"  10,890 ","  9,900 "
Apple,iPad Pro 11 inch (3rd),iPad Pro 11 inch (3rd),512G,"  10,120 ","  9,200 "
Apple,iPad Pro 11 inch (3rd),iPad Pro 11 inch (3rd),256G,"  9,570 ","  8,700 "
Apple,iPad Pro 11 inch (3rd),iPad Pro 11 inch (3rd),128G,"  8,910 ","  8,100 "
Apple,iPad Pro 11 inch (2nd),iPad Pro 11 inch (2nd),1TB,"  7,920 ","  7,200 "
Apple,iPad Pro 11 inch (2nd),iPad Pro 11 inch (2nd),512G,"  7,590 ","  6,900 "
Apple,iPad Pro 11 inch (2nd),iPad Pro 11 inch (2nd),256G,"  6,710 ","  6,100 "
Apple,iPad Pro 11 inch (2nd),iPad Pro 11 inch (2nd),128G,"  5,720 ","  5,200 "
Apple,iPad Pro 11 inch,iPad Pro 11 inch,1TB,"  5,280 ","  4,800 "
Apple,iPad Pro 11 inch,iPad Pro 11 inch,512G,"  4,730 ","  4,300 "
Apple,iPad Pro 11 inch,iPad Pro 11 inch,256G,"  4,290 ","  3,900 "
Apple,iPad Pro 11 inch,iPad Pro 11 inch,64G,"  3,410 ","  3,100 "
Apple,iPad Air 13 inch (M3),iPad Air 13 inch (M3),1TB,"  13,750 ","  12,500 "
Apple,iPad Air 13 inch (M3),iPad Air 13 inch (M3),512G,"  11,990 ","  10,900 "
Apple,iPad Air 13 inch (M3),iPad Air 13 inch (M3),256G,"  10,450 ","  9,500 "
Apple,iPad Air 13 inch (M3),iPad Air 13 inch (M3),128G,"  9,350 ","  8,500 "
Apple,iPad Air 11 inch (M3),iPad Air 11 inch (M3),1TB,"  11,550 ","  10,500 "
Apple,iPad Air 11 inch (M3),iPad Air 11 inch (M3),512G,"  9,570 ","  8,700 "
Apple,iPad Air 11 inch (M3),iPad Air 11 inch (M3),256G,"  7,920 ","  7,200 "
Apple,iPad Air 11 inch (M3),iPad Air 11 inch (M3),128G,"  6,930 ","  6,300 "
Apple,iPad Air (M2),iPad Air 13 inch (M2),1TB,"  16,830 ","  15,300 "
Apple,iPad Air (M2),iPad Air 13 inch (M2),512G,"  14,190 ","  12,900 "
Apple,iPad Air (M2),iPad Air 13 inch (M2),256G,"  11,990 ","  10,900 "
Apple,iPad Air (M2),iPad Air 13 inch (M2),128G,"  10,670 ","  9,700 "
Apple,iPad Air (M2),iPad Air 11 inch (M2),1TB,"  14,850 ","  13,500 "
Apple,iPad Air (M2),iPad Air 11 inch (M2),512G,"  12,100 ","  11,000 "
Apple,iPad Air (M2),iPad Air 11 inch (M2),256G,"  9,350 ","  8,500 "
Apple,iPad Air (M2),iPad Air 11 inch (M2),128G,"  7,920 ","  7,200 "
Apple,iPad Air 5,iPad Air 5,256G,"  6,930 ","  6,300 "
Apple,iPad Air 5,iPad Air 5,64G,"  5,830 ","  5,300 "
Apple,iPad Air 4,iPad Air 4,256G,"  4,950 ","  4,500 "
Apple,iPad Air 4,iPad Air 4,64G,"  3,960 ","  3,600 "
Apple,iPad Air 3,iPad Air 3,256G,"  2,530 ","  2,300 "
Apple,iPad Air 3,iPad Air 3,64G,"  1,320 ","  1,200 "
Apple,iPad mini 6,iPad mini 6,256G,"  5,390 ","  4,900 "
Apple,iPad mini 6,iPad mini 6,64G,"  4,510 ","  4,100 "
Apple,iPad mini 5,iPad mini 5,256G,"  2,200 ","  2,000 "
Apple,iPad mini 5,iPad mini 5,64G,"  1,650 ","  1,500 "
Apple,iPad 11,iPad 11,512G,"  7,260 ","  6,600 "
Apple,iPad 11,iPad 11,256G,"  5,940 ","  5,400 "
Apple,iPad 11,iPad 11,128G,"  4,400 ","  4,000 "
Apple,iPad 10,iPad 10,256G,"  5,610 ","  5,100 "
Apple,iPad 10,iPad 10,64G,"  4,730 ","  4,300 "
Apple,iPad 9,iPad 9,256G,"  3,850 ","  3,500 "
Apple,iPad 9,iPad 9,64G,"  2,970 ","  2,700 "
Apple,iPad 8,iPad 8,128G,"  2,420 ","  2,200 "
Apple,iPad 8,iPad 8,32G,"  1,980 ","  1,800 "
Apple,iPad 7,iPad 7,128G,"  1,980 ","  1,800 "
Apple,iPad 7,iPad 7,32G,"  1,210 ","  1,100 "
Apple,iPad 6,iPad 6,128G,"  1,100 ","  1,000 "
Apple,iPad 6,iPad 6,32G,  770 ,  700 
`;

const phone = `
Apple,iPhone 17 Pro,iPhone 17 Pro Max,2TB,"  43,120 ","  39,200 "
Apple,iPhone 17 Pro,iPhone 17 Pro Max,1TB,"  36,080 ","  32,800 "
Apple,iPhone 17 Pro,iPhone 17 Pro Max,512G,"  32,670 ","  29,700 "
Apple,iPhone 17 Pro,iPhone 17 Pro Max,256G,"  28,050 ","  25,500 "
Apple,iPhone 17 Pro,iPhone 17 Pro,1TB,"  32,670 ","  29,700 "
Apple,iPhone 17 Pro,iPhone 17 Pro,512G,"  29,040 ","  26,400 "
Apple,iPhone 17 Pro,iPhone 17 Pro,256G,"  24,750 ","  22,500 "
Apple,iPhone Air,iPhone Air,1TB,"  25,190 ","  22,900 "
Apple,iPhone Air,iPhone Air,512G,"  22,660 ","  20,600 "
Apple,iPhone Air,iPhone Air,256G,"  19,800 ","  18,000 "
Apple,iPhone 17,iPhone 17,512G,"  22,660 ","  20,600 "
Apple,iPhone 17,iPhone 17,256G,"  18,480 ","  16,800 "
Apple,iPhone 16e,iPhone 16e,512G,"  13,420 ","  12,200 "
Apple,iPhone 16e,iPhone 16e,256G,"  11,550 ","  10,500 "
Apple,iPhone 16e,iPhone 16e,128G,"  10,230 ","  9,300 "
Apple,iPhone 16 Pro,iPhone 16 Pro Max,1TB,"  25,740 ","  23,400 "
Apple,iPhone 16 Pro,iPhone 16 Pro Max,512G,"  22,990 ","  20,900 "
Apple,iPhone 16 Pro,iPhone 16 Pro Max,256G,"  20,900 ","  19,000 "
Apple,iPhone 16 Pro,iPhone 16 Pro,1TB,"  21,890 ","  19,900 "
Apple,iPhone 16 Pro,iPhone 16 Pro,512G,"  19,250 ","  17,500 "
Apple,iPhone 16 Pro,iPhone 16 Pro,256G,"  17,820 ","  16,200 "
Apple,iPhone 16 Pro,iPhone 16 Pro,128G,"  16,610 ","  15,100 "
Apple,iPhone 16,iPhone 16 Plus,512G,"  16,720 ","  15,200 "
Apple,iPhone 16,iPhone 16 Plus,256G,"  14,740 ","  13,400 "
Apple,iPhone 16,iPhone 16 Plus,128G,"  13,750 ","  12,500 "
Apple,iPhone 16,iPhone 16,512G,"  14,960 ","  13,600 "
Apple,iPhone 16,iPhone 16,256G,"  12,980 ","  11,800 "
Apple,iPhone 16,iPhone 16,128G,"  12,320 ","  11,200 "
Apple,iPhone 15 Pro,iPhone 15 Pro Max,1TB,"  19,360 ","  17,600 "
Apple,iPhone 15 Pro,iPhone 15 Pro Max,512G,"  15,840 ","  14,400 "
Apple,iPhone 15 Pro,iPhone 15 Pro Max,256G,"  14,520 ","  13,200 "
Apple,iPhone 15 Pro,iPhone 15 Pro,1TB,"  16,830 ","  15,300 "
Apple,iPhone 15 Pro,iPhone 15 Pro,512G,"  14,520 ","  13,200 "
Apple,iPhone 15 Pro,iPhone 15 Pro,256G,"  13,310 ","  12,100 "
Apple,iPhone 15 Pro,iPhone 15 Pro,128G,"  12,320 ","  11,200 "
Apple,iPhone 15,iPhone 15 Plus,512G,"  11,660 ","  10,600 "
Apple,iPhone 15,iPhone 15 Plus,256G,"  11,660 ","  10,600 "
Apple,iPhone 15,iPhone 15 Plus,128G,"  11,000 ","  10,000 "
Apple,iPhone 15,iPhone 15,512G,"  11,880 ","  10,800 "
Apple,iPhone 15,iPhone 15,256G,"  11,000 ","  10,000 "
Apple,iPhone 15,iPhone 15,128G,"  10,560 ","  9,600 "
Apple,iPhone 14 Pro,iPhone 14 Pro Max,1TB,"  13,860 ","  12,600 "
Apple,iPhone 14 Pro,iPhone 14 Pro Max,512G,"  13,860 ","  12,600 "
Apple,iPhone 14 Pro,iPhone 14 Pro Max,256G,"  13,860 ","  12,600 "
Apple,iPhone 14 Pro,iPhone 14 Pro Max,128G,"  12,870 ","  11,700 "
Apple,iPhone 14 Pro,iPhone 14 Pro,1TB,"  11,770 ","  10,700 "
Apple,iPhone 14 Pro,iPhone 14 Pro,512G,"  11,660 ","  10,600 "
Apple,iPhone 14 Pro,iPhone 14 Pro,256G,"  11,330 ","  10,300 "
Apple,iPhone 14 Pro,iPhone 14 Pro,128G,"  10,560 ","  9,600 "
Apple,iPhone 14,iPhone 14 Plus,512G,"  8,030 ","  7,300 "
Apple,iPhone 14,iPhone 14 Plus,256G,"  7,480 ","  6,800 "
Apple,iPhone 14,iPhone 14 Plus,128G,"  6,930 ","  6,300 "
Apple,iPhone 14,iPhone 14,512G,"  8,030 ","  7,300 "
Apple,iPhone 14,iPhone 14,256G,"  7,370 ","  6,700 "
Apple,iPhone 14,iPhone 14,128G,"  6,710 ","  6,100 "
Apple,iPhone SE3,iPhone SE3,256G,"  2,090 ","  1,900 "
Apple,iPhone SE3,iPhone SE3,128G,"  1,870 ","  1,700 "
Apple,iPhone SE3,iPhone SE3,64G,"  1,650 ","  1,500 "
Apple,iPhone 13 Pro,iPhone 13 Pro Max,1TB,"  10,890 ","  9,900 "
Apple,iPhone 13 Pro,iPhone 13 Pro Max,512G,"  10,670 ","  9,700 "
Apple,iPhone 13 Pro,iPhone 13 Pro Max,256G,"  10,560 ","  9,600 "
Apple,iPhone 13 Pro,iPhone 13 Pro Max,128G,"  9,130 ","  8,300 "
Apple,iPhone 13 Pro,iPhone 13 Pro,1TB,"  8,250 ","  7,500 "
Apple,iPhone 13 Pro,iPhone 13 Pro,512G,"  8,140 ","  7,400 "
Apple,iPhone 13 Pro,iPhone 13 Pro,256G,"  8,140 ","  7,400 "
Apple,iPhone 13 Pro,iPhone 13 Pro,128G,"  7,260 ","  6,600 "
Apple,iPhone 13,iPhone 13,512G,"  6,710 ","  6,100 "
Apple,iPhone 13,iPhone 13,256G,"  5,940 ","  5,400 "
Apple,iPhone 13,iPhone 13,128G,"  5,170 ","  4,700 "
Apple,iPhone 13,iPhone 13 mini,512G,"  5,060 ","  4,600 "
Apple,iPhone 13,iPhone 13 mini,256G,"  4,840 ","  4,400 "
Apple,iPhone 13,iPhone 13 mini,128G,"  4,180 ","  3,800 "
Apple,iPhone 12 Pro,iPhone 12 Pro Max,512G,"  6,710 ","  6,100 "
Apple,iPhone 12 Pro,iPhone 12 Pro Max,256G,"  6,600 ","  6,000 "
Apple,iPhone 12 Pro,iPhone 12 Pro Max,128G,"  6,160 ","  5,600 "
Apple,iPhone 12 Pro,iPhone 12 Pro,512G,"  5,060 ","  4,600 "
Apple,iPhone 12 Pro,iPhone 12 Pro,256G,"  5,060 ","  4,600 "
Apple,iPhone 12 Pro,iPhone 12 Pro,128G,"  4,620 ","  4,200 "
Apple,iPhone 12,iPhone 12,256G,"  3,630 ","  3,300 "
Apple,iPhone 12,iPhone 12,128G,"  3,410 ","  3,100 "
Apple,iPhone 12,iPhone 12,64G,"  2,860 ","  2,600 "
Apple,iPhone 12,iPhone 12 mini,256G,"  2,860 ","  2,600 "
Apple,iPhone 12,iPhone 12 mini,128G,"  2,530 ","  2,300 "
Apple,iPhone 12,iPhone 12 mini,64G,"  2,200 ","  2,000 "
Apple,iPhone SE2,iPhone SE 2,256G,"  1,210 ","  1,100 "
Apple,iPhone SE2,iPhone SE 2,128G,  990 ,  900 
Apple,iPhone SE2,iPhone SE 2,64G,  880 ,  800 
Apple,iPhone 11 Pro,iPhone 11 Pro Max,512G,"  4,400 ","  4,000 "
Apple,iPhone 11 Pro,iPhone 11 Pro Max,256G,"  4,290 ","  3,900 "
Apple,iPhone 11 Pro,iPhone 11 Pro Max,64G,"  3,960 ","  3,600 "
Apple,iPhone 11 Pro,iPhone 11 Pro,512G,"  3,960 ","  3,600 "
Apple,iPhone 11 Pro,iPhone 11 Pro,256G,"  3,850 ","  3,500 "
Apple,iPhone 11 Pro,iPhone 11 Pro,64G,"  3,410 ","  3,100 "
Apple,iPhone 11,iPhone 11,256G,"  3,630 ","  3,300 "
Apple,iPhone 11,iPhone 11,128G,"  3,190 ","  2,900 "
Apple,iPhone 11,iPhone 11,64G,"  2,970 ","  2,700 "
Apple,iPhone Xs,iPhone Xs Max,512G,"  1,980 ","  1,800 "
Apple,iPhone Xs,iPhone Xs Max,256G,"  1,980 ","  1,800 "
Apple,iPhone Xs,iPhone Xs Max,64G,"  1,760 ","  1,600 "
Apple,iPhone Xs,iPhone Xs,512G,"  1,760 ","  1,600 "
Apple,iPhone Xs,iPhone Xs,256G,"  1,650 ","  1,500 "
Apple,iPhone Xs,iPhone Xs,64G,"  1,430 ","  1,300 "
Apple,iPhone XR,iPhone XR,256G,"  2,090 ","  1,900 "
Apple,iPhone XR,iPhone XR,128G,"  1,980 ","  1,800 "
Apple,iPhone XR,iPhone XR,64G,"  1,650 ","  1,500 "
Apple,iPhone X,iPhone X,256G,"  1,210 ","  1,100 "
Apple,iPhone X,iPhone X,64G,  990 ,  900 




Samsung,Galaxy Z,Galaxy Z Fold6,,"  9,900 ","  9,000 "
Samsung,Galaxy Z,Galaxy Z Flip6,,"  5,500 ","  5,000 "
Samsung,Galaxy Z,Galaxy Z Fold5,,"  3,630 ","  3,300 "
Samsung,Galaxy Z,Galaxy Z Flip5,,"  1,870 ","  1,700 "
Samsung,Galaxy Z,Galaxy Z Fold4,,"  2,970 ","  2,700 "
Samsung,Galaxy Z,Galaxy Z Flip4,,"  1,430 ","  1,300 "
Samsung,Galaxy Z,Galaxy Z fold3 5G,,"  1,870 ","  1,700 "
Samsung,Galaxy Z,Galaxy Z Flip3 5G,,  990 ,  900 
Samsung,Galaxy Z,Galaxy Z fold2 5G,,"  1,210 ","  1,100 "
Samsung,Galaxy S24,Galaxy S24 Ultra,,"  9,680 ","  8,800 "
Samsung,Galaxy S24,Galaxy S24+,,"  6,930 ","  6,300 "
Samsung,Galaxy S24,Galaxy S24 FE,,"  6,930 ","  6,300 "
Samsung,Galaxy S24,Galaxy S24,,"  5,170 ","  4,700 "
Samsung,Galaxy S23,Galaxy S23 Ultra,,"  7,370 ","  6,700 "
Samsung,Galaxy S23,Galaxy S23+,,"  5,500 ","  5,000 "
Samsung,Galaxy S23,Galaxy S23 FE,,"  3,520 ","  3,200 "
Samsung,Galaxy S23,Galaxy S23,,"  4,400 ","  4,000 "
Samsung,Galaxy S22,Galaxy S22 Ultra,,"  4,400 ","  4,000 "
Samsung,Galaxy S22,Galaxy S22+,,"  2,750 ","  2,500 "
Samsung,Galaxy S22,Galaxy S22,,"  2,200 ","  2,000 "
Samsung,Galaxy S21,Galaxy S21 Ultra 5G,,"  3,190 ","  2,900 "
Samsung,Galaxy S21,Galaxy S21 FE 5G,,"  1,870 ","  1,700 "
Samsung,Galaxy S21,Galaxy S21+ 5G,,"  1,980 ","  1,800 "
Samsung,Galaxy S21,Galaxy S21 5G,,"  1,540 ","  1,400 "
Samsung,Galaxy S20,Galaxy S20 Ultra 5G,,"  1,760 ","  1,600 "
Samsung,Galaxy S20,Galaxy S20 FE 5G,,"  1,210 ","  1,100 "
Samsung,Galaxy S20,Galaxy S20+ 5G,,  990 ,  900 
Samsung,Galaxy S20,Galaxy S20 5G,,  880 ,  800 
Samsung,Galaxy Note,Galaxy Note20 Ultra 5G,,"  2,970 ","  2,700 "
Samsung,Galaxy Note,Galaxy Note20 5G,,"  1,980 ","  1,800 "
Samsung,Galaxy Note,Galaxy Note10+,,"  1,650 ","  1,500 "
Samsung,Galaxy Note,Galaxy Note10 Lite,,  880 ,  800 
Samsung,Galaxy Note,Galaxy Note10,,  880 ,  800 
Samsung,Galaxy A,Galaxy A71 5G,,  770 ,  700 
Samsung,Galaxy A,Galaxy A55 5G,,"  3,410 ","  3,100 "
Samsung,Galaxy A,Galaxy A54 5G,,"  1,980 ","  1,800 "
Samsung,Galaxy A,Galaxy A53 5G,,  990 ,  900 
Samsung,Galaxy A,Galaxy A52s 5G,,  770 ,  700 
Samsung,Galaxy A,Galaxy A51 5G,,  770 ,  700 
Samsung,Galaxy A,Galaxy A42 5G,,  770 ,  700 
Samsung,Galaxy A,Galaxy A35 5G,,"  2,860 ","  2,600 "
Samsung,Galaxy A,Galaxy A34 5G,,"  1,320 ","  1,200 "
Samsung,Galaxy A,Galaxy A33 5G,,  770 ,  700 
Samsung,Galaxy M,Galaxy M53 5G,,"  1,100 ","  1,000 "
Sony,Xperia 1,Xperia 1 VI,,"  7,480 ","  6,800 "
Sony,Xperia 1,Xperia 1 V,,"  4,510 ","  4,100 "
Sony,Xperia 1,Xperia 1 IV,,"  2,640 ","  2,400 "
Sony,Xperia 1,Xperia 1 III 5G,,"  1,430 ","  1,300 "
Sony,Xperia 1,Xperia 1 II,,  990 ,  900 
Sony,Xperia 5,Xperia 5 V,,"  3,300 ","  3,000 "
Sony,Xperia 5,Xperia 5 IV,,  990 ,  900 
Sony,Xperia 10,Xperia 10 VI,,"  2,970 ","  2,700 "
Sony,Xperia 10,Xperia 10 V,,"  1,760 ","  1,600 "
Sony,Xperia 10,Xperia 10 IV,,  880 ,  800 
ASUS,Zenfone,Zenfone 11 Ultra,,"  5,720 ","  5,200 "
ASUS,Zenfone,Zenfone 10,,"  2,640 ","  2,400 "
ASUS,Zenfone,Zenfone 9,,"  2,420 ","  2,200 "
ASUS,Zenfone,Zenfone 8 (ZS590KS) 5G,,"  1,430 ","  1,300 "
ASUS,Zenfone,Zenfone 8 Flip,,  990 ,  900 
ASUS,Zenfone,ZenFone 6 Edition 30 (ZS630KL),,  770 ,  700 
ASUS,ROG 8,ROG Phone 8 Pro Edition,,"  7,920 ","  7,200 "
ASUS,ROG 8,ROG Phone 8 Pro,,"  7,260 ","  6,600 "
ASUS,ROG 8,ROG Phone 8,,"  6,270 ","  5,700 "
ASUS,ROG 7,ROG Phone 7 Ultimate,,"  5,060 ","  4,600 "
ASUS,ROG 7,ROG Phone 7,,"  5,720 ","  5,200 "
ASUS,ROG 6,ROG Phone 6D Ultimate,,"  3,410 ","  3,100 "
ASUS,ROG 6,ROG Phone 6 Pro,,"  4,950 ","  4,500 "
ASUS,ROG 6,ROG Phone 6,,"  3,300 ","  3,000 "
ASUS,ROG 6,ROG Phone 6D,,"  3,410 ","  3,100 "
ASUS,ROG 5,ROG Phone 5s Pro,,"  2,090 ","  1,900 "
ASUS,ROG 5,ROG Phone 5s,,"  2,090 ","  1,900 "
ASUS,ROG 5,ROG Phone 5,,"  1,210 ","  1,100 "
ASUS,ROG 3,ROG Phone 3,,"  1,100 ","  1,000 "
ASUS,ROG 2,ROG Phone ll,,  770 ,  700 
HTC,U24,U24 Pro,,"  2,860 ","  2,600 "
HTC,U23,U23 pro,,"  1,320 ","  1,200 "
HTC,U23,U23,,"  1,100 ","  1,000 "
HTC,U20,U20 5G,,  770 ,  700 
HTC,Desire,Desire 22 Pro,,  770 ,  700 
OPPO,Reno12,Reno12 Pro 5G,,"  3,960 ","  3,600 "
OPPO,Reno12,Reno12 5G,,"  3,410 ","  3,100 "
OPPO,Reno12,Reno12 F 5G,,"  2,200 ","  2,000 "
OPPO,Reno11,Reno11 Pro,,"  3,080 ","  2,800 "
OPPO,Reno11,Reno11,,"  2,090 ","  1,900 "
OPPO,Reno11,Reno11 F 5G,,"  1,980 ","  1,800 "
OPPO,Reno10,Reno10 Pro+,,"  3,630 ","  3,300 "
OPPO,Reno10,Reno10 Pro,,"  2,530 ","  2,300 "
OPPO,Reno10,Reno10,,"  1,980 ","  1,800 "
OPPO,Reno 8,Reno 8 Pro,,"  2,640 ","  2,400 "
OPPO,Reno 8,Reno 8,,"  1,650 ","  1,500 "
OPPO,Reno 8,Reno 8T,,"  1,650 ","  1,500 "
OPPO,Reno 8,Reno 8Z,,"  1,320 ","  1,200 "
OPPO,Reno 7,Reno 7 Pro,,"  1,540 ","  1,400 "
OPPO,Reno 7,Reno 7,,"  1,430 ","  1,300 "
OPPO,Reno 7,Reno 7Z,,  990 ,  900 
OPPO,Reno 6,Reno6 Pro 5G,,"  1,320 ","  1,200 "
OPPO,Reno 6,Reno6 5G,,"  1,210 ","  1,100 "
OPPO,Reno 6,Reno6 Z 5G,,  770 ,  700 
OPPO,Reno 5,Reno5 Pro 5G,,  880 ,  800 
OPPO,Reno 5,Reno5,,  880 ,  800 
OPPO,Reno 5,Reno5 Z,,  770 ,  700 
OPPO,Reno 4,Reno4 Pro 5G,,  770 ,  700 
OPPO,Find N,Find N3,,"  7,370 ","  6,700 "
OPPO,Find N,Find N3 Flip,,"  3,630 ","  3,300 "
OPPO,Find N,Find N2 Flip,,"  2,420 ","  2,200 "
OPPO,Find X,Find X5 Pro,,"  2,530 ","  2,300 "
OPPO,Find X,Find X3 Pro,,"  1,320 ","  1,200 "
OPPO,Find X,Find X2 Pro,,  990 ,  900 
OPPO,Find X,Find X2,,"  1,100 ","  1,000 "
OPPO,A系列,A98,,"  1,320 ","  1,200 "
OPPO,A系列,A3 Pro 5G,,"  1,650 ","  1,500 "
OPPO,A系列,A78,,  770 ,  700 
Google,Pixel 9,Pixel 9 Pro Fold,,"  15,510 ","  14,100 "
Google,Pixel 9,Pixel 9 Pro XL,,"  10,010 ","  9,100 "
Google,Pixel 9,Pixel 9 Pro,,"  8,250 ","  7,500 "
Google,Pixel 9,Pixel 9,,"  5,940 ","  5,400 "
Google,Pixel 8,Pixel 8 Pro,,"  5,170 ","  4,700 "
Google,Pixel 8,Pixel 8,,"  3,630 ","  3,300 "
Google,Pixel 8,Pixel 8a,,"  3,190 ","  2,900 "
Google,Pixel 7,Pixel 7 Pro,,"  3,080 ","  2,800 "
Google,Pixel 7,Pixel 7,,"  2,090 ","  1,900 "
Google,Pixel 7,Pixel 7a,,"  2,200 ","  2,000 "
Google,Pixel 6,Pixel 6 Pro,,"  2,200 ","  2,000 "
Google,Pixel 6,Pixel 6,,"  1,430 ","  1,300 "
Google,Pixel 6,Pixel 6a,,"  1,210 ","  1,100 "
Google,Pixel 5,Pixel 5,,  990 ,  900 
Google,Pixel 4,Pixel 4a (5G),,  770 ,  700 
Google,Pixel 4,Pixel 4 XL,,  770 ,  700 
Xiaomi,Xiaomi 14,Xiaomi 14 Ultra,,"  8,470 ","  7,700 "
Xiaomi,Xiaomi 14,Xiaomi 14T Pro,,"  3,960 ","  3,600 "
Xiaomi,Xiaomi 14,Xiaomi 14T,,"  3,190 ","  2,900 "
Xiaomi,Xiaomi 14,Xiaomi 14,,"  5,610 ","  5,100 "
Xiaomi,Xiaomi 13,Xiaomi 13 Pro,,"  5,280 ","  4,800 "
Xiaomi,Xiaomi 13,Xiaomi 13,,"  3,960 ","  3,600 "
Xiaomi,Xiaomi 13,Xiaomi 13T Pro,,"  3,740 ","  3,400 "
Xiaomi,Xiaomi 13,Xiaomi 13T,,"  2,310 ","  2,100 "
Xiaomi,Xiaomi 13,Xiaomi 13 Lite,,"  1,760 ","  1,600 "
Xiaomi,Xiaomi 12,Xiaomi 12 Pro,,"  2,420 ","  2,200 "
Xiaomi,Xiaomi 12,Xiaomi 12T Pro,,"  2,310 ","  2,100 "
Xiaomi,Xiaomi 12,Xiaomi 12T,,"  1,760 ","  1,600 "
Xiaomi,Xiaomi 12,Xiaomi 12,,"  1,760 ","  1,600 "
Xiaomi,Xiaomi 12,Xiaomi 12X,,"  1,650 ","  1,500 "
Xiaomi,Xiaomi 12,Xiaomi 12 Lite,,"  1,430 ","  1,300 "
Xiaomi,Xiaomi 11,Xiaomi 11T Pro,,"  1,320 ","  1,200 "
Xiaomi,Xiaomi 11,Xiaomi 11T,,  990 ,  900 
Xiaomi,Xiaomi 11,Xiaomi 11 Lite 5G NE,,  770 ,  700 
Xiaomi,Xiaomi 11,Mi 11 5G,,  880 ,  800 
Xiaomi,Xiaomi 11,Mi 11 Lite 5G,,  770 ,  700 
Xiaomi,Xiaomi 10,Mi 10T Pro,,  880 ,  800 
Xiaomi,Xiaomi 10,Mi 10 Lite 5G,,  880 ,  800 
Xiaomi,Redmi Note 12,Redmi Note 12 Pro+ 5G,,"  1,870 ","  1,700 "
Xiaomi,Redmi Note 12,Redmi Note 12 Pro 5G,,"  1,650 ","  1,500 "
Xiaomi,Redmi Note 12,Redmi Note 12 5G,,  880 ,  800 
Xiaomi,Redmi Note 11,Redmi Note 11 Pro+ 5G,,  990 ,  900 
Xiaomi,Redmi Note 11,Redmi Note 11 Pro 5G,,  880 ,  800 
Xiaomi,Redmi Note 11,Redmi Note 11s 5G,,  770 ,  700 
Samsung,Galaxy Z,Galaxy Z Fold7,,"  11,330 ","  10,300 "
Samsung,Galaxy Z,Galaxy Z Flip7,,"  7,040 ","  6,400 "
Samsung,Galaxy S25,Galaxy S25,,"  6,820 ","  6,200 "
Samsung,Galaxy S25,Galaxy S25+,,"  8,800 ","  8,000 "
Samsung,Galaxy S25,Galaxy S25 Ultra,,"  12,980 ","  11,800 "
Samsung,Galaxy S25,Galaxy S25 Edge,,"  9,790 ","  8,900 "
Samsung,Galaxy A,Galaxy A15 5G,,"  1,320 ","  1,200 "
Samsung,Galaxy A,Galaxy A25 5G,,"  1,760 ","  1,600 "
Samsung,Galaxy A,Galaxy A16 5G,,"  1,760 ","  1,600 "
Samsung,Galaxy A,Galaxy A26 5G,,"  2,750 ","  2,500 "
Samsung,Galaxy A,Galaxy A36 5G,,"  3,520 ","  3,200 "
Samsung,Galaxy A,Galaxy A56 5G,,"  3,520 ","  3,200 "
OPPO,A系列,A3x,,  880 ,  800 
OPPO,A系列,A5 5G,,"  1,100 ","  1,000 "
OPPO,A系列,A5 Pro 5G,,"  1,430 ","  1,300 "
OPPO,Reno 13,Reno13 F 5G,,"  2,640 ","  2,400 "
OPPO,Reno 13,Reno13 5G,,"  3,740 ","  3,400 "
OPPO,Reno 13,Reno13 Pro 5G,,"  5,280 ","  4,800 "
OPPO,Reno 14,Reno14 F 5G,,"  2,860 ","  2,600 "
OPPO,Reno 14,Reno14 5G,,"  4,840 ","  4,400 "
OPPO,Reno 14,Reno14 Pro 5G,,"  6,270 ","  5,700 "
OPPO,Find X8,Find X8,,"  5,170 ","  4,700 "
OPPO,Find X8,Find X8 Pro,,"  7,040 ","  6,400 "
OPPO,Find X9,Find X9,,"  10,340 ","  9,400 "
OPPO,Find X9,Find X9 Pro,,"  13,970 ","  12,700 "
Xiaomi,Xiaomi MIX Flip,Xiaomi MIX Flip,,"  5,280 ","  4,800 "
Xiaomi,Xiaomi 15,Xiaomi 15,,"  5,500 ","  5,000 "
Xiaomi,Xiaomi 15,Xiaomi 15 Ultra,,"  8,580 ","  7,800 "
Xiaomi,Redmi Note 13,Redmi Note 13,,  990 ,  900 
Xiaomi,Redmi Note 13,Redmi Note 13 5G,,  990 ,  900 
Xiaomi,Redmi Note 13,Redmi Note 13 Pro 5G,,"  1,980 ","  1,800 "
Xiaomi,Redmi Note 13,Redmi Note 13 Pro+ 5G,,"  2,420 ","  2,200 "
Xiaomi,Redmi 14,Redmi 14 C,,  990 ,  900 
Xiaomi,Redmi Note 14,Redmi Note 14,,"  1,210 ","  1,100 "
Xiaomi,Redmi Note 14,Redmi Note 14 5G,,"  1,210 ","  1,100 "
Xiaomi,Redmi Note 14,Redmi Note 14 Pro 5G,,"  6,710 ","  6,100 "
Xiaomi,Redmi Note 14,Redmi Note 14 Pro+ 5G,,"  2,310 ","  2,100 "
Xiaomi,POCO F,POCO F7,,"  9,240 ","  8,400 "
Xiaomi,POCO F,POCO F7 Pro,,"  3,630 ","  3,300 "
Xiaomi,POCO F,POCO F7 Ultra,,"  4,840 ","  4,400 "
Xiaomi,POCO M,POCO M7 Pro 5G,,"  3,740 ","  3,400 "
Xiaomi,POCO X,POCO X7,,"  4,730 ","  4,300 "
Xiaomi,POCO X,POCO X7 Pro,,"  7,040 ","  6,400 "
Xiaomi,POCO C,POCO C75,,  880 ,  800 
Xiaomi,POCO M,POCO M6,,  990 ,  900 
ASUS,Zenfone 12,Zenfone 12 Ultra,,"  7,810 ","  7,100 "
ASUS,ROG 9,ROG Phone 9,,"  8,140 ","  7,400 "
ASUS,ROG 9,ROG Phone 9 Pro,,"  8,800 ","  8,000 "
ASUS,ROG 9,ROG Phone 9 Pro Edition,,"  9,570 ","  8,700 "
Google,Pixel 9,Pixel 9a,,"  3,960 ","  3,600 "
Google,Pixel 10,Pixel 10,,"  6,820 ","  6,200 "
Google,Pixel 10,Pixel 10 Pro,,"  8,910 ","  8,100 "
Google,Pixel 10,Pixel 10 Pro XL,,"  11,220 ","  10,200 "
Google,Pixel 10,Pixel 10 Pro Fold,,"  16,830 ","  15,300 "


`;

const wearable = `
Apple,Apple Watch Ultra 2,Apple Watch Ultra 2,LTE/鈦金屬/49mm,"4,950","4,500"
Apple,Apple Watch Ultra,Apple Watch Ultra,LTE/鈦金屬/49mm,"2,640","2,400"
Apple,Apple Watch Series 9,Apple Watch Series 9,LTE/不鏽鋼/45mm,"3,630","3,300"
Apple,Apple Watch Series 9,Apple Watch Series 9,LTE/不鏽鋼/41mm,"3,410","3,100"
Apple,Apple Watch Series 9,Apple Watch Series 9,LTE/鋁金屬/45mm,"3,300","3,000"
Apple,Apple Watch Series 9,Apple Watch Series 9,LTE/鋁金屬/41mm,"2,970","2,700"
Apple,Apple Watch Series 9,Apple Watch Series 9,GPS/鋁金屬/45mm,"2,860","2,600"
Apple,Apple Watch Series 9,Apple Watch Series 9,GPS/鋁金屬/41mm,"2,640","2,400"
Apple,Apple Watch Series 8,Apple Watch Series 8,LTE/不鏽鋼/45mm,"1,980","1,800"
Apple,Apple Watch Series 8,Apple Watch Series 8,LTE/不鏽鋼/41mm,"1,980","1,800"
Apple,Apple Watch Series 8,Apple Watch Series 8,LTE/鋁金屬/45mm,"1,980","1,800"
Apple,Apple Watch Series 8,Apple Watch Series 8,LTE/鋁金屬/41mm,"1,980","1,800"
Apple,Apple Watch Series 8,Apple Watch Series 8,GPS/鋁金屬/45mm,"1,760","1,600"
Apple,Apple Watch Series 8,Apple Watch Series 8,GPS/鋁金屬/41mm,"1,760","1,600"
Apple,Apple Watch Series 7,Apple Watch Series 7,LTE/不鏽鋼/45mm,"1,430","1,300"
Apple,Apple Watch Series 7,Apple Watch Series 7,LTE/不鏽鋼/41mm,"1,430","1,300"
Apple,Apple Watch Series 7,Apple Watch Series 7,LTE/鋁金屬/45mm,"1,100","1,000"
Apple,Apple Watch Series 7,Apple Watch Series 7,LTE/鋁金屬/41mm,"1,100","1,000"
Apple,Apple Watch Series 7,Apple Watch Series 7,GPS/鋁金屬/45mm,"1,100","1,000"
Apple,Apple Watch Series 7,Apple Watch Series 7,GPS/鋁金屬/41mm,"1,100","1,000"
Apple,Apple Watch Series 6,Apple Watch Series 6,LTE/不鏽鋼/44mm,880,800
Apple,Apple Watch Series 6,Apple Watch Series 6,LTE/不鏽鋼/40mm,880,800
Apple,Apple Watch Series 6,Apple Watch Series 6,LTE/鋁金屬/44mm,660,600
Apple,Apple Watch Series 6,Apple Watch Series 6,LTE/鋁金屬/40mm,660,600
Apple,Apple Watch Series 6,Apple Watch Series 6,GPS/鋁金屬/44mm,660,600
Apple,Apple Watch Series 6,Apple Watch Series 6,GPS/鋁金屬/40mm,660,600
Apple,Apple Watch SE2,Apple Watch SE2,LTE/鋁金屬/44mm,990,900
Apple,Apple Watch SE2,Apple Watch SE2,GPS/鋁金屬/44mm,990,900
Apple,Apple Watch SE2,Apple Watch SE2,LTE/鋁金屬/40mm,990,900
Apple,Apple Watch SE2,Apple Watch SE2,GPS/鋁金屬/40mm,990,900
Apple,Apple Watch Series 9 Hermès,Apple Watch Series 9 Hermès,LTE/不鏽鋼/45mm,"3,630","3,300"
Apple,Apple Watch Series 9 Hermès,Apple Watch Series 9 Hermès,LTE/不鏽鋼/41mm,"3,410","3,100"
Apple,Apple Watch Series 8 Hermès,Apple Watch Series 8 Hermès,LTE/不鏽鋼/45mm,"1,980","1,800"
Apple,Apple Watch Series 8 Hermès,Apple Watch Series 8 Hermès,LTE/不鏽鋼/41mm,"1,980","1,800"
Apple,Apple Watch Series 7 Hermès,Apple Watch Series 7 Hermès,LTE/不鏽鋼/45mm,"1,430","1,300"
Apple,Apple Watch Series 7 Hermès,Apple Watch Series 7 Hermès,LTE/不鏽鋼/41mm,"1,430","1,300"
Apple,Apple Watch Series 6 Hermès,Apple Watch Series 6 Hermès,LTE/44mm,880,800
Apple,Apple Watch Series 6 Hermès,Apple Watch Series 6 Hermès,LTE/40mm,880,800
Apple,Apple Watch Series 7 Edition,Apple Watch Series 7 Edition,LTE/鈦金屬/45mm,"1,430","1,300"
Apple,Apple Watch Series 7 Edition,Apple Watch Series 7 Edition,LTE/鈦金屬/41mm,"1,430","1,300"
Apple,Apple Watch Series 6 Edition,Apple Watch Series 6 Edition,LTE/鈦金屬/44mm,880,800
Apple,Apple Watch Series 6 Edition,Apple Watch Series 6 Edition,LTE/鈦金屬/40mm,880,800
Apple,Apple Watch Series 7 Nike+,Apple Watch Series 7 Nike+,LTE/鋁金屬/45mm,"1,870","1,700"
Apple,Apple Watch Series 7 Nike+,Apple Watch Series 7 Nike+,LTE/鋁金屬/41mm,"1,650","1,500"
Apple,Apple Watch Series 7 Nike+,Apple Watch Series 7 Nike+,GPS/鋁金屬/45mm,"1,650","1,500"
Apple,Apple Watch Series 7 Nike+,Apple Watch Series 7 Nike+,GPS/鋁金屬/41mm,"1,430","1,300"
Apple,Apple Watch Series 6 Nike+,Apple Watch Series 6 Nike+, LTE/鋁金屬/44mm,"1,210","1,100"
Apple,Apple Watch Series 6 Nike+,Apple Watch Series 6 Nike+,LTE/鋁金屬/40mm,990,900
Apple,Apple Watch Series 6 Nike+,Apple Watch Series 6 Nike+, GPS/鋁金屬/44mm,990,900
Apple,Apple Watch Series 6 Nike+,Apple Watch Series 6 Nike+,GPS/鋁金屬/40mm,990,900
`;

const headers = [
  "type",
  "brand",
  "model",
  "spec",
  "originalPrice",
  "discountPrice",
];

const parseConfig = {
  header: false,
  skipEmptyLines: true,
};

// use papaParse to parse the csv string
const laptopParsed = Papa.parse(laptop.trim(), parseConfig);
const tabletParsed = Papa.parse(tablet.trim(), parseConfig);
const phoneParsed = Papa.parse(phone.trim(), parseConfig);
const wearableParsed = Papa.parse(wearable.trim(), parseConfig);

const generateUniqBrand = (parsed) => {
  const brandSet = new Set();
  parsed.data.forEach((item) => {
    brandSet.add(item[0]);
  });
  return Array.from(brandSet);
};

const generateSelectBoxHtml = (parsed) => {
  const brands = generateUniqBrand(parsed);
  const htmlString = brands
    .map((brand) => {
      const modelSet = new Set();
      parsed.data.forEach((item) => {
        if (item[0] === brand) {
          modelSet.add(item[1]);
        }
      });
      const models = Array.from(modelSet);
      return $(`<optgroup label="${brand}"></optgroup>`)
        .append(
          models.map((model) => {
            return $(
              `<option data-model='${model}' data-brand='${brand}'>${model}</option>`
            );
          })
        )
        .prop("outerHTML");
    })
    .join("\n");

  return htmlString;
};

$(document).ready(function () {
  $("#select-box").change(function () {
    const selectedElement = $(this).find(":selected");
    const brand = selectedElement.data("brand") || "-";
    const model = selectedElement.data("model") || "-";
    const type = $(this).data("type");

    $("#tab h3").text(`${brand}`);
    $("#tab h2").html(`${model}<span>系列</span>`);

    let parsedData;
    switch (type) {
      case "phone":
        parsedData = phoneParsed;
        break;
      case "tablet":
        parsedData = tabletParsed;
        break;
      case "laptop":
        parsedData = laptopParsed;
        break;
      case "wearable":
        parsedData = wearableParsed;
        break;
      default:
        throw new Error("unknown type");
    }

    if (type === "laptop") {
      $(".gobuttonfull.notpc").hide();
      $(".notpc").hide();
      $(".gobuttonfull.pc").show();
      $("#header_five").show();
      if (/windows?/i.test(brand)) {
        $("#header_spec").text("代數");
      } else if (/apple/i.test(brand)) {
        $("#header_spec").text("規格");
      }
}

else if (type === "wearable") {
  $("#header_spec").text("規格");
}


else {
      $(".gobuttonfull.pc").hide();
      $(".gobuttonfull.notpc").show();
      $(".notpc").show();
      $("#header_five").hide();
      $("#header_spec").text("容量");
    }

    const filteredData = parsedData.data.filter(
      (item) => item[0] === brand && item[1] === model
    );

    // clear table content
    $("#tab .table_box tbody").empty();

    filteredData.forEach((item) =>
      $("#tab .table_box tbody").append(
        `
        <tr>
          <td>${item[2]}</td>
          <td>${item[3]}</td>
          <td class="prbig"><span>${item[4]}</span></td>
          <td>${item[5]}</td>
        </tr>
      `
      )
    );
  });

  $("button.tablink").click(function () {
    const type = $(this).data("type");
    let htmlString = "";
    switch (type) {
      case "phone":
        htmlString = generateSelectBoxHtml(phoneParsed);
        break;
      case "tablet":
        htmlString = generateSelectBoxHtml(tabletParsed);
        break;
      case "laptop":
        htmlString = generateSelectBoxHtml(laptopParsed);
        break;
      case "wearable":
        htmlString = generateSelectBoxHtml(wearableParsed);
        break;
      default:
        throw new Error("unknown type");
    }

    $("#select-box").html(htmlString).data("type", type);
    // trigger select first option
    $("#mainContent .select-box").change();

    if (type === "laptop") {
      $(".con01").hide();
      $(".con04").show();
    } else {
      $(".con01").show();
      $(".con04").hide();
    }
  });

  $("button.tablink").first().click();
});
