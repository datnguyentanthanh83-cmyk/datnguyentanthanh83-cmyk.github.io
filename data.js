/* Macro Eco — daily content only. UI lives in index.html (do not replace daily). */
window.MACRO_DATA = {
 "meta": {
  "title": "Macro Markets Dashboard",
  "subtitle": "Theo dõi hàng ngày · Lãi suất · Tỷ giá · Tài sản rủi ro · Châu Á",
  "dateLabel": "T3 sáng · 15/12/2026",
  "asOf": "Bản sáng · số liệu tính đến ~07:22 15/12/2026 (GMT+7) · chứng khoán Mỹ đóng cửa 14/12, hợp đồng tương lai Mỹ ~07:22 · lợi suất, USD, vàng, dầu, ngoại hối và Bitcoin ~07:22 · Nikkei, Kospi đầu phiên 15/12 · Việt Nam đóng cửa 14/12 · tỷ giá trung tâm 14/12, Vietcombank 23:00 14/12, SJC 14/12 · OMO 14/12, LNH 11/12",
  "status": "Bản tin vĩ mô sáng · 15/12/2026"
 },
 "cards": [
  {
   "icon": "📈",
   "title": "US Rates & Fed",
   "subtitle": "So với kỳ gần nhất (FOMC)",
   "tag": "Fed ở 4,00–4,25% sau lần tăng 09/12; CME định giá gần 83% khả năng tăng tiếp 25bp vào tháng 1, PPI tháng 11 công bố 20:30 tối nay",
   "tagClass": "amber",
   "level": "4.00–4.25%",
   "levelSmall": "Fed funds · sau FOMC 09/12",
   "cols": [
    "Chỉ số",
    "Kỳ gần nhất",
    "Kỳ trước"
   ],
   "rows": [
    {
     "name": "Fed funds (FOMC 09/12 · 28/10)",
     "day": "+25bp",
     "dayClass": "up",
     "week": "Giữ nguyên",
     "weekClass": "flat"
    },
    {
     "name": "Phiếu bầu (09/12 · 28/10)",
     "day": "12–0 tăng",
     "dayClass": "up",
     "week": "10–2 giữ",
     "weekClass": "flat"
    },
    {
     "name": "Dot plot cuối 2027 (09/12 · 16/09)",
     "day": "4.6%",
     "dayClass": "up",
     "week": "4.1%",
     "weekClass": "flat"
    },
    {
     "name": "CME: tăng 25bp T1 (14/12 · tối 11/12)",
     "day": "~83%",
     "dayClass": "up",
     "week": "71.2%",
     "weekClass": "flat"
    },
    {
     "name": "CME: tổng tăng ≥50bp đến T3 (14/12)",
     "day": "53.2%",
     "dayClass": "up",
     "week": "—",
     "weekClass": "flat"
    },
    {
     "name": "NFP T11 · T10 (Cons ~86k)",
     "day": "−6k",
     "dayClass": "down",
     "week": "+144k",
     "weekClass": "flat"
    },
    {
     "name": "PCE lõi dự báo 2027 (09/12 · 16/09)",
     "day": "2.7%",
     "dayClass": "up",
     "week": "2.5%",
     "weekClass": "flat"
    }
   ],
   "note": "",
   "news": "Fed giữ mặt bằng 4,00–4,25% sau lần tăng 25 điểm cơ bản hôm 09/12, và theo CNBC dẫn CME FedWatch, thị trường thấy gần 83% khả năng tăng thêm 25 điểm cơ bản tại cuộc họp 26–27/01. FXStreet dẫn Societe Generale cho biết 17/18 thành viên dự báo lãi suất từ 4,625% trở lên trong năm 2027 và 8/18 người dự báo 4,875%, tức thêm ba lần tăng, đồng thời Fed nâng ước tính lãi suất cân bằng dài hạn lên 3,4%. Tâm điểm tiếp theo là PPI tháng 11 lúc 20:30 tối nay (giờ Việt Nam): các nhà kinh tế do Dow Jones khảo sát dự báo PPI giảm 0,1% so với tháng trước và tăng 6% so với cùng kỳ, sau mức +0,3% và 6,5% của tháng 10."
  },
  {
   "icon": "📊",
   "title": "US Bond Yields",
   "subtitle": "2Y · 10Y · ~07:22 15/12 so với đóng cửa 11/12 · Δ tuần so với đóng cửa 07/12",
   "tag": "Lợi suất 10 năm 4,853% (−3bp), 2 năm 4,727% (−3bp) khi dòng tiền tìm đến trái phiếu trong phiên cổ phiếu giảm; so với 07/12, 10 năm thấp hơn 13bp",
   "tagClass": "amber",
   "level": "4.85%",
   "levelSmall": "10Y · ~07:22 15/12",
   "cols": [
    "Chỉ số",
    "Δ ngày",
    "Δ tuần"
   ],
   "rows": [
    {
     "name": "2Y UST",
     "day": "−3bp",
     "dayClass": "down",
     "week": "−6bp",
     "weekClass": "down",
     "live": "ust2y"
    },
    {
     "name": "10Y UST",
     "day": "−3bp",
     "dayClass": "down",
     "week": "−13bp",
     "weekClass": "down",
     "live": "ust10y"
    },
    {
     "name": "2s10s (13bp)",
     "day": "0bp",
     "dayClass": "flat",
     "week": "−7bp",
     "weekClass": "down",
     "live": "ust2s10s"
    }
   ],
   "note": "",
   "news": "CNBC cho biết lợi suất trái phiếu Kho bạc Mỹ giảm trong phiên 14/12 khi nhà đầu tư tìm đến tài sản an toàn giữa đợt bán tháo cổ phiếu mới: lợi suất 10 năm đóng cửa quanh 4,859%, 2 năm quanh 4,72% và 30 năm quanh 5,23%. Đến khoảng 07:22 giờ Việt Nam, 10 năm ở 4,853% (−3bp so với 4,883% ngày 11/12), 2 năm 4,727% (−3bp) và 30 năm 5,235%, đường cong 2s10s ở 13bp. Việc lợi suất dài hạn giảm dù kỳ vọng Fed tăng lãi suất vẫn trên 80% cho thấy thị trường bắt đầu định giá rủi ro tăng trưởng, và PPI tối nay sẽ quyết định xu hướng này có tiếp diễn hay không."
  },
  {
   "icon": "💵",
   "title": "DXY",
   "subtitle": "US Dollar Index · đóng cửa 14/12 so với 11/12 · % tuần so với 07/12",
   "tag": "DXY tăng +0.39% lên 105,92, cao nhất kể từ tháng 3/2025 theo FXStreet, nhờ kỳ vọng Fed diều hâu và tâm lý né rủi ro",
   "tagClass": "red",
   "level": "105.92",
   "cols": [
    "Chỉ số",
    "% ngày",
    "% tuần"
   ],
   "rows": [
    {
     "name": "DXY",
     "day": "+0.39%",
     "dayClass": "up",
     "week": "+1.22%",
     "weekClass": "up",
     "live": "dxy"
    }
   ],
   "note": "",
   "news": "Chỉ số USD đóng cửa phiên 14/12 ở 105,919 (+0,39% so với 105,506 ngày 11/12 và +1,22% so với 07/12). FXStreet viết DXY đã lên mức cao nhất kể từ tháng 3/2025, được hỗ trợ bởi lộ trình chính sách diều hâu của Fed, lạm phát dai dẳng và tâm lý né rủi ro, đồng thời USD vẫn tăng dù giá dầu và lợi suất trái phiếu Mỹ giảm. BBH cho rằng “xu hướng tăng theo chu kỳ của USD vẫn còn nguyên”, nhưng FXStreet lưu ý mức độ kỳ vọng đã được phản ánh vào giá sẽ ngày càng quan trọng khi DXY tiến sát các vùng kháng cự lớn.",
   "levelSmall": "đóng cửa 14/12"
  },
  {
   "icon": "🔥",
   "title": "Inflation",
   "subtitle": "Actual · Cons · Prev · CPI tháng 11 (công bố 10/12) · PCE tháng 10",
   "tag": "CPI tháng 11: −0,1% so với tháng trước, 3,7% so với cùng kỳ; lõi +0,2% (2,9%) – đúng dự báo nhưng lạm phát dịch vụ cốt lõi vẫn nóng",
   "tagClass": "amber",
   "level": "3.7%",
   "levelSmall": "CPI YoY · T11",
   "cols": [
    "Chỉ số",
    "Actual",
    "Cons",
    "Prev"
   ],
   "rows": [
    {
     "name": "CPI MoM",
     "day": "−0.1%",
     "dayClass": "flat",
     "week": "+0.4%",
     "weekClass": "flat",
     "cons": "−0.1%",
     "consClass": "flat"
    },
    {
     "name": "CPI YoY",
     "day": "+3.7%",
     "dayClass": "flat",
     "week": "+3.7%",
     "weekClass": "flat",
     "cons": "+3.7%",
     "consClass": "flat"
    },
    {
     "name": "CPI lõi MoM",
     "day": "+0.2%",
     "dayClass": "flat",
     "week": "+0.3%",
     "weekClass": "up",
     "cons": "+0.2%",
     "consClass": "flat"
    },
    {
     "name": "CPI lõi YoY",
     "day": "+2.9%",
     "dayClass": "flat",
     "week": "+2.6%",
     "weekClass": "flat",
     "cons": "+2.9%",
     "consClass": "flat"
    },
    {
     "name": "PCE MoM",
     "day": "+0.3%",
     "dayClass": "flat",
     "week": "+0.5%",
     "weekClass": "flat",
     "cons": "+0.3%",
     "consClass": "flat"
    },
    {
     "name": "PCE YoY",
     "day": "+3.8%",
     "dayClass": "flat",
     "week": "+3.6%",
     "weekClass": "flat",
     "cons": "+3.8%",
     "consClass": "flat"
    },
    {
     "name": "PCE lõi MoM",
     "day": "+0.3%",
     "dayClass": "flat",
     "week": "+0.3%",
     "weekClass": "flat",
     "cons": "+0.3%",
     "consClass": "flat"
    },
    {
     "name": "PCE lõi YoY",
     "day": "+3.3%",
     "dayClass": "down",
     "week": "+3.1%",
     "weekClass": "flat",
     "cons": "+3.2%",
     "consClass": "flat"
    }
   ],
   "note": "",
   "news": "CPI tháng 11 công bố tối 10/12 giảm 0,1% so với tháng trước và tăng 3,7% so với cùng kỳ, trong khi CPI lõi tăng 0,2% và 2,9%, đều đúng dự báo (CNBC, BLS); điểm đáng lo là CPI lõi so với cùng kỳ đã cao hơn mức 2,6% của tháng 10. Trong ngày 14/12 không có số liệu lạm phát mới của Mỹ. PPI tháng 11 sẽ công bố lúc 8:30 sáng 15/12 giờ New York (20:30 giờ Việt Nam) và được Investing.com xem là phép thử tiếp theo cho xu hướng lạm phát “dai dẳng”; trong tuần, doanh số bán lẻ cũng sẽ giúp đánh giá sức chi tiêu mùa lễ (Thanh Niên)."
  },
  {
   "icon": "🏦",
   "title": "Equities & Risk",
   "subtitle": "Mỹ đóng cửa 14/12 · % tuần so với đóng cửa 07/12 (VIX: so với 07/12) · hợp đồng tương lai ~07:22 15/12",
   "tag": "Phố Wall đảo chiều giảm: S&P 500 −1.15% về 6.984,58, Nasdaq −1.18%, SOX −3.07%; Oracle vượt kỳ vọng giúp hợp đồng tương lai hồi (S&P +0.36%, Nasdaq 100 +0.39%)",
   "tagClass": "red",
   "level": "6,984.58",
   "levelSmall": "S&P 500 · đóng 14/12",
   "cols": [
    "Chỉ số",
    "% ngày",
    "% tuần"
   ],
   "rows": [
    {
     "name": "S&P 500",
     "day": "−1.15%",
     "dayClass": "down",
     "week": "−3.29%",
     "weekClass": "down",
     "live": "spx"
    },
    {
     "name": "Nasdaq",
     "day": "−1.18%",
     "dayClass": "down",
     "week": "−2.17%",
     "weekClass": "down",
     "live": "ndx"
    },
    {
     "name": "Dow",
     "day": "−1.01%",
     "dayClass": "down",
     "week": "−3.81%",
     "weekClass": "down",
     "live": "dji"
    },
    {
     "name": "Russell 2000",
     "day": "−0.97%",
     "dayClass": "down",
     "week": "−3.84%",
     "weekClass": "down",
     "live": "rut"
    },
    {
     "name": "SOX",
     "day": "−3.07%",
     "dayClass": "down",
     "week": "—",
     "weekClass": "flat"
    },
    {
     "name": "VIX (đóng 14/12)",
     "day": "+5.85%",
     "dayClass": "down",
     "week": "+5.80%",
     "weekClass": "down"
    }
   ],
   "note": "",
   "news": "Theo MarketWatch, phiên 14/12 Dow giảm 494,33 điểm (−1,01%) xuống 48.499,55, S&P 500 giảm 81,59 điểm (−1,15%) xuống 6.984,58 và Nasdaq giảm 279,21 điểm (−1,18%) xuống 23.308,75, sau khi đà tăng đầu phiên nhanh chóng tan biến. Cổ phiếu công nghệ và ngân hàng dẫn đầu chiều giảm: một quỹ ETF ngân hàng giảm 11 phiên liên tiếp, chuỗi dài nhất từng ghi nhận; Microsoft giảm 2,7% và Meta giảm 4% sau sự cố gián đoạn dịch vụ, còn SOX giảm 3,07% và Nvidia giảm 3,07%. VIX đóng cửa 24,61 (+5,85%). Sau giờ đóng cửa, Oracle công bố quý 2 tài khóa 2027 với EPS điều chỉnh 2,04 USD (dự báo 1,89 USD) và doanh thu 22,09 tỷ USD (+38%), trong đó hạ tầng đám mây tăng 146%, nghĩa vụ hợp đồng còn lại lên 638 tỷ USD và kế hoạch chi đầu tư 90–95 tỷ USD được giữ nguyên, nhưng dòng tiền tự do âm 24,4 tỷ USD (Investing.com); cổ phiếu tăng mạnh ngoài giờ. Đến khoảng 07:22 giờ Việt Nam, hợp đồng tương lai S&P 500 +0,36%, Nasdaq 100 +0,39% và Dow +0,25%. Hôm nay còn có sự kiện hết hạn khóa bán cổ phiếu sau IPO của Anthropic, mở đường cho tối đa 229 triệu cổ phiếu được bán ra."
  },
  {
   "icon": "🛢️",
   "title": "Oil & Commodities",
   "subtitle": "Dầu, vàng ~07:22 15/12 so với chốt/đóng cửa 11/12 · % tuần so với 07/12",
   "tag": "Brent chốt 14/12 ở 84,78 USD, gần như đi ngang khi rủi ro vùng Vịnh (thủy lôi Hormuz, Houthi) cân bằng lo ngại dư cung; vàng −1.52% về 3.673 USD do USD mạnh",
   "tagClass": "amber",
   "level": "$84.78",
   "levelSmall": "Brent HĐ T2 · chốt 14/12",
   "cols": [
    "Tài sản",
    "% ngày",
    "% tuần"
   ],
   "rows": [
    {
     "name": "WTI (HĐ T1)",
     "day": "+0.04%",
     "dayClass": "up",
     "week": "−5.34%",
     "weekClass": "down",
     "live": "wti"
    },
    {
     "name": "Brent (HĐ T2)",
     "day": "+0.01%",
     "dayClass": "up",
     "week": "−5.68%",
     "weekClass": "down",
     "live": "brent"
    },
    {
     "name": "Vàng giao ngay",
     "day": "−1.52%",
     "dayClass": "down",
     "week": "−2.83%",
     "weekClass": "down",
     "live": "gold"
    }
   ],
   "note": "",
   "news": "Morningstar (Dow Jones) ghi Brent hợp đồng tháng gần nhất chốt phiên 14/12 ở 84,78 USD/thùng (+0,01%), còn MarketWatch mô tả giá dầu gần như không đổi khi rủi ro vùng Vịnh làm dịu nỗi lo dư cung; đến khoảng 07:22 giờ Việt Nam, WTI ở 77,23 USD. So với 07/12, Brent vẫn thấp hơn 5,68% và WTI thấp hơn 5,34%, cho thấy thị trường vẫn ưu tiên câu chuyện cung dồi dào hơn là các vụ tàu chở dầu trúng thủy lôi quanh Hormuz. Vàng giao ngay ở 3.672,96 USD/oz (−1,52% so với 11/12), chịu sức ép từ USD lên đỉnh 21 tháng và kỳ vọng Fed tiếp tục tăng lãi suất."
  },
  {
   "icon": "🇻🇳",
   "title": "Asia / Việt Nam / EM",
   "subtitle": "VN-Index · NHNN · USD/VND · đóng cửa 14/12 · % tuần so với 07/12",
   "tag": "Việt Nam và Mỹ ký thỏa thuận thương mại tại G20 (rạng sáng 15/12 giờ Việt Nam) nhưng mức thuế Mỹ áp lên hàng Việt Nam chưa được chốt; VN-Index đóng 14/12 ở 1.662,02, NHNN bơm ròng 9.291 tỷ đồng, LNH qua đêm lên 5,11%",
   "tagClass": "amber",
   "level": "1,662.02",
   "cols": [
    "Chỉ số",
    "% ngày",
    "% tuần"
   ],
   "rows": [
    {
     "name": "VN-Index (đóng 14/12)",
     "day": "+0.12%",
     "dayClass": "up",
     "week": "+0.25%",
     "weekClass": "up",
     "live": "vnindex"
    },
    {
     "name": "USD/VND VCB giữa (14/12 23:00)",
     "day": "25.990",
     "week": "SBV 25.704 (+15)",
     "live": "usdvnd"
    },
    {
     "name": "OMO ròng 14/12 · dư cầm cố",
     "day": "+9.291 tỷ",
     "dayClass": "up",
     "week": "176.314 tỷ",
     "weekClass": "up"
    },
    {
     "name": "LNH qua đêm · 1 tháng (11/12)",
     "day": "5.11%",
     "dayClass": "up",
     "week": "7.76%",
     "weekClass": "up"
    }
   ],
   "note": "",
   "news": "Theo Reuters, ông Trump và Chủ tịch nước Tô Lâm đã ký thỏa thuận thương mại tại hội nghị G20 ở Doral, Florida, theo đó Việt Nam xóa thuế đối với hàng Mỹ, cam kết mua 2,6 tỷ USD nông sản và mua, thuê hàng chục máy bay Boeing; Nhà Trắng cho biết các hợp đồng đã ký trị giá 19,2 tỷ USD, gồm 20 máy bay Boeing 777-9, cùng hợp tác về lò phản ứng hạt nhân mô-đun nhỏ. Tuy vậy, mức thuế cuối cùng Mỹ áp lên hàng Việt Nam chưa được công bố và sẽ phụ thuộc vào cuộc điều tra về dư thừa công suất, dự kiến chỉ chốt vào đầu năm 2027; trước đó Washington từng nói mức trần là 20% nếu có thỏa thuận và 35% nếu đàm phán thất bại. Trong nước, VN-Index đóng cửa 14/12 ở 1.662,02 điểm (+0,12%), NHNN bơm ròng 9.290,88 tỷ đồng qua OMO với lãi suất 4,5%, dư cầm cố 176.313,57 tỷ đồng, còn lãi suất liên ngân hàng phiên 11/12 tăng ở mọi kỳ hạn ngắn: qua đêm 5,11%, 1 tuần 5,12%, 2 tuần 5,37% và 1 tháng 7,76%.",
   "levelSmall": "VN-Index · đóng 14/12"
  },
  {
   "icon": "🌏",
   "title": "Asia Markets",
   "subtitle": "Nikkei, Kospi đầu phiên 15/12 · Hang Seng, Shanghai đóng cửa 14/12 · % tuần so với đóng cửa 07/12",
   "tag": "Châu Á mở cửa đi xuống theo Phố Wall: Nikkei −0.51%, Kospi −0.51% lúc mở cửa; Trung Quốc công bố số liệu tháng 11 lúc 09:00 giờ Việt Nam",
   "tagClass": "red",
   "level": "Nikkei 58.385",
   "cols": [
    "Chỉ số",
    "% ngày",
    "% tuần"
   ],
   "rows": [
    {
     "name": "Nikkei 225 (đầu phiên)",
     "day": "−0.51%",
     "dayClass": "down",
     "week": "−2.08%",
     "weekClass": "down"
    },
    {
     "name": "Kospi (mở cửa)",
     "day": "−0.51%",
     "dayClass": "down",
     "week": "−2.27%",
     "weekClass": "down"
    },
    {
     "name": "Hang Seng (14/12)",
     "day": "+0.47%",
     "dayClass": "up",
     "week": "−0.09%",
     "weekClass": "down"
    },
    {
     "name": "Shanghai Composite (14/12)",
     "day": "+0.10%",
     "dayClass": "up",
     "week": "+0.89%",
     "weekClass": "up"
    }
   ],
   "note": "",
   "news": "Yonhap cho biết Kospi mở cửa giảm 26,12 điểm (−0,51%) xuống 5.105,12 điểm theo đà giảm của Phố Wall, giữa lo ngại về giao dịch AI và các bước đi tiếp theo của Fed, dù kết quả tốt của Oracle có thể hỗ trợ nhóm công nghệ. Nikkei 225 mở cửa ở 58.385,30 điểm (−0,51%), trong khi lợi suất trái phiếu Nhật 10 năm ở khoảng 2,52% trước cuộc họp BOJ ngày 17–18/12. Hang Seng và Shanghai Composite chưa mở cửa; phiên 14/12 hai chỉ số lần lượt tăng 0,47% và 0,10%.",
   "levelSmall": "đầu phiên 15/12"
  },
  {
   "icon": "🌍",
   "title": "FX — Majors",
   "subtitle": "~07:22 15/12 · % tuần so với 07/12",
   "tag": "USD/JPY quanh 161.82, EUR/USD lùi về 1.0739 khi DXY đứng ở đỉnh 21 tháng",
   "tagClass": "amber",
   "level": "USD/JPY 161.82",
   "cols": [
    "Cặp",
    "Mức",
    "% tuần"
   ],
   "rows": [
    {
     "name": "EUR/USD",
     "day": "1.0739",
     "week": "−1.24%",
     "weekClass": "down",
     "live": "eurusd"
    },
    {
     "name": "GBP/USD",
     "day": "1.2841",
     "week": "−1.19%",
     "weekClass": "down",
     "live": "gbpusd"
    },
    {
     "name": "USD/JPY",
     "day": "161.82",
     "week": "+1.01%",
     "weekClass": "up",
     "live": "usdjpy"
    }
   ],
   "note": "",
   "news": "Đến khoảng 07:22 giờ Việt Nam, EUR/USD ở 1.0739 (−1,24% so với 07/12), GBP/USD 1.2841 và USD/JPY 161.82 (+1,01% trong cùng giai đoạn). Đồng yên vẫn yếu quanh vùng 161–162 dù BOJ được kỳ vọng tăng lãi suất lên 1,50% vào ngày 18/12, trong khi ECB và BoE cùng được dự báo tăng lãi suất vào 17/12, nên chênh lệch kỳ vọng chính sách trong tuần này sẽ quyết định USD có tiếp tục mạnh hay không.",
   "levelSmall": "~07:22 15/12"
  }
 ],
 "geoNews": {
  "title": "Địa chính trị · Tin quan trọng",
  "window": "19:42 14/12 – 07:22 15/12/2026 (GMT+7) · 24 giờ gần nhất",
  "sourceNote": "",
  "items": [
   {
    "tag": "Hormuz / Iran",
    "tagClass": "oil",
    "when": "14–15/12",
    "headline": "Iran nói thêm hai tàu chở dầu được Mỹ hộ tống trúng thủy lôi ở Hormuz, nâng tổng số lên tám tàu trong một ngày",
    "summary": "Hải quân Vệ binh Cách mạng Iran (IRGC) cho biết chiều 14/12 hai tàu chở dầu đang rời eo Hormuz dưới sự hộ tống của máy bay quân sự Mỹ đã phát nổ và phải dừng lại sau khi trúng thủy lôi ở phía bắc đảo Đại Tunb, đồng thời cảnh báo chủ tàu không nên tin vào bảo đảm an toàn của Bộ Chỉ huy Trung tâm Mỹ (Mehr). Al Jazeera dẫn phía Iran nói tổng cộng tám tàu đã trúng mìn trong 24 giờ qua, bác bỏ tuyên bố của Mỹ rằng tuyến đường thủy an toàn; các con số chưa được xác minh độc lập.",
    "url": "https://en.mehrnews.com/news/250131/"
   },
   {
    "tag": "Iran – Mỹ / Israel",
    "tagClass": "oil",
    "when": "15/12",
    "headline": "Ông Mohsen Rezaei đe dọa tấn công “bất kỳ địa điểm nào” được Mỹ và Israel dùng để tấn công Iran",
    "summary": "Theo Al Jazeera, quan chức an ninh Iran Mohsen Rezaei cảnh báo Tehran có thể đánh vào bất kỳ địa điểm nào được Mỹ và Israel sử dụng để tấn công nước này, trong khi ông Trump nói tại G20 rằng ông muốn “giải quyết xong Iran”. Lời đe dọa nối tiếp vụ IRGC tuyên bố tấn công căn cứ Ali Al Salem ở Kuwait hôm 14/12, làm tăng rủi ro với các nước vùng Vịnh có căn cứ Mỹ.",
    "url": "https://www.aljazeera.com/news/liveblog/2026/12/15/iran-war-live-rezaei-threatens-to-hit-any-location-used-for-us-attacks"
   },
   {
    "tag": "Houthi – Saudi Arabia",
    "tagClass": "oil",
    "when": "14/12",
    "headline": "Liên quân do Saudi dẫn đầu nói đã chặn UAV của Houthi nhắm vào một cơ sở dân sự ở Riyadh",
    "summary": "Người phát ngôn liên quân Turki Al-Maliki cho biết hệ thống phòng không đã đánh chặn và phá hủy một máy bay không người lái do Houthi phóng về phía một cơ sở dân sự ở thủ đô Riyadh (Arab News, 14/12). Vụ việc nối tiếp các đe dọa của Houthi với cảng Jeddah và tuyến ống Đông – Tây, giữ phần bù rủi ro cho nguồn cung dầu qua Biển Đỏ.",
    "url": "https://www.arabnews.com/saudi-arabia/coalition-says-attempted-houthi-attack-on-civilian-site-in-riyadh-thwarted-3016456"
   },
   {
    "tag": "Mỹ – Việt Nam / G20",
    "tagClass": "trade",
    "when": "15/12",
    "headline": "Việt Nam và Mỹ ký thỏa thuận thương mại, nhưng mức thuế Mỹ áp lên hàng Việt Nam chưa được chốt",
    "summary": "Ông Trump và Chủ tịch nước Tô Lâm ký thỏa thuận tại G20 ở Doral, theo đó Việt Nam xóa thuế với hàng Mỹ, mua 2,6 tỷ USD nông sản và ký các hợp đồng trị giá 19,2 tỷ USD, gồm 20 máy bay Boeing 777-9 (Reuters, AP). Mức thuế cuối cùng với hàng Việt Nam sẽ phụ thuộc vào cuộc điều tra dư thừa công suất của Mỹ, dự kiến chốt đầu năm 2027; Washington từng nêu trần 20% nếu có thỏa thuận và 35% nếu thất bại.",
    "url": "https://finance.yahoo.com/economy/policy/articles/trump-vietnamese-president-lam-sign-205829807.html"
   },
   {
    "tag": "Mỹ – Trung Quốc",
    "tagClass": "trade",
    "when": "15–16/12",
    "headline": "Ông Trump chiêu đãi ông Tập Cận Bình sau G20 khi thỏa thuận đình chiến thuế quan sắp hết hạn",
    "summary": "Bloomberg cho biết ông Trump sẽ tổ chức bữa tối riêng với ông Tập Cận Bình vào cuối hội nghị G20 (tối thứ Ba giờ Mỹ, tức sáng 16/12 giờ Việt Nam), cuộc gặp thứ tư giữa hai nhà lãnh đạo, trong khi quan chức Mỹ hạ thấp kỳ vọng về đàm phán hay thông báo mới. Thỏa thuận đình chiến thuế quan hết hạn vào tháng 1, dù ông Trump nói sẽ gia hạn.",
    "url": "https://news.bloomberglaw.com/international-trade/trump-and-xi-to-dine-after-g20-as-us-officials-downplay-tension"
   }
  ]
 },
 "aiNews": {
  "title": "Tin AI · 24h",
  "window": "24h gần nhất",
  "items": [
   {
    "tag": "Hạ tầng AI",
    "when": "15/12",
    "headline": "Oracle vượt dự báo và hoàn tất sớm khu trung tâm dữ liệu 1,2 GW cho OpenAI ở Abilene, Texas",
    "summary": "Doanh thu quý 2 tài khóa 2027 của Oracle đạt 22,09 tỷ USD, tăng 38%; doanh thu hạ tầng đám mây tăng hơn gấp đôi, còn lượng hợp đồng chưa thực hiện giảm từ 664 tỷ USD xuống 638 tỷ USD. Oracle cũng đã hoàn tất sớm khu trung tâm dữ liệu 1,2 GW cho OpenAI ở Abilene, Texas (Yahoo Finance, 04:07 ICT 15/12/2026). Cổ phiếu Oracle tăng khoảng 3% đến 4,3% ngoài giờ.",
    "url": "https://finance.yahoo.com/markets/stocks/article/oracle-beats-on-earnings-and-revenue-210729373.html"
   },
   {
    "tag": "Hạ tầng AI",
    "when": "15/12",
    "headline": "Cloudflare ký hợp đồng AI hơn 8,6 tỷ USD trong 7 năm và nâng dự báo doanh thu quý 4",
    "summary": "Cloudflare ký hợp đồng hơn 8,6 tỷ USD trong 7 năm với một công ty AI Mỹ giấu tên, đồng thời nâng dự báo doanh thu quý 4 lên 875 đến 876 triệu USD (Reuters qua Investing.com, 05:31 ICT 15/12/2026). Cổ phiếu Cloudflare tăng hơn 3% ngoài giờ.",
    "url": "https://www.investing.com/news/stock-market-news/cloudflare-signs-86-billion-ai-deal-raises-revenue-forecasts-5086044"
   },
   {
    "tag": "Gọi vốn AI",
    "when": "15/12",
    "headline": "Perplexity gọi vốn ở mức định giá 35 tỷ USD, có Nvidia tham gia",
    "summary": "Perplexity gọi vốn ở mức định giá 35 tỷ USD, có sự tham gia của Nvidia. Doanh thu của công ty tăng 4,5 lần, còn mức đốt tiền giảm 47% (TechCrunch, 03:41 ICT 15/12/2026). Nguồn không nêu phản ứng giá.",
    "url": "https://techcrunch.com/2026/12/14/perplexity-raises-at-35-billion-valuation-with-participation-from-nvidia/"
   },
   {
    "tag": "Trung tâm dữ liệu",
    "when": "14/12",
    "headline": "AWS ký biên bản ghi nhớ với Singapore về đề xuất phân bổ 100 MW công suất trung tâm dữ liệu mới",
    "summary": "AWS đã ký biên bản ghi nhớ với Cục Phát triển Kinh tế Singapore về đề xuất phân bổ 100 MW công suất trung tâm dữ liệu mới (CNA, 16:08 ICT 14/12/2026). Nguồn không nêu phản ứng giá.",
    "url": "https://www.channelnewsasia.com/singapore/aws-expand-data-centre-capacity-ai-adoption-mou-6714666"
   },
   {
    "tag": "Kiểm soát xuất khẩu",
    "when": "14/12",
    "headline": "Thượng nghị sĩ hai đảng yêu cầu thu hồi giấy phép bán chip Nvidia sang Trung Quốc và Đông Nam Á",
    "summary": "Các thượng nghị sĩ thuộc cả hai đảng yêu cầu thu hồi giấy phép bán chip Nvidia sang Trung Quốc và Đông Nam Á, trước phiên điều trần của Bộ trưởng Thương mại Lutnick vào thứ Năm (Washington Post, 22:58 ICT 14/12/2026). Cổ phiếu Nvidia và chỉ số chip cùng giảm 3,1% trong phiên 14/12 (Reuters qua Investing.com).",
    "url": "https://www.washingtonpost.com/technology/2026/12/14/senators-will-demand-lutnick-launch-crackdown-nvidia-chip-exports/"
   }
  ]
 },
 "comment": {
  "badge": "Macro Eco · Nhận định",
  "title": "Bản tin sáng T3 · 15/12/2026 · Khung tin từ 19:42 ngày 14/12 đến ~07:22 ngày 15/12/2026 (giờ Việt Nam, ICT)",
  "paragraphs": [
   "<strong>1) Fed.</strong> Trong khung tin 19:42 14/12 – 07:22 15/12/2026 (giờ Việt Nam), Mỹ không có số liệu kinh tế mới, nhưng thị trường tiếp tục tiêu hóa thông điệp diều hâu từ FOMC 09/12: CNBC dẫn CME FedWatch cho thấy gần 83% khả năng Fed tăng thêm 25 điểm cơ bản vào tháng 1, còn Societe Generale lưu ý 8/18 thành viên Fed dự báo thêm ba lần tăng trong năm 2027. Áp dụng lăng kính dòng tiền Fed, lạm phát vẫn dai dẳng (CPI lõi 2,9%, PPI tháng 10 tăng 6,5% so với cùng kỳ), thị trường lao động đã nguội (NFP tháng 11 −6 nghìn) nhưng Fed vẫn ưu tiên lạm phát, khiến lãi suất thực ở mức cao và điều kiện tài chính thắt lại qua kênh USD mạnh. Điểm đáng chú ý là lợi suất 10 năm giảm về 4,853% trong khi DXY lên 105,92: đây là tín hiệu thị trường bắt đầu lo cho tăng trưởng nhiều hơn lo lạm phát, phù hợp với việc cổ phiếu ngân hàng giảm 11 phiên liên tiếp. Vì vậy, PPI tối nay (dự báo −0,1% so với tháng trước, 6% so với cùng kỳ) là phép thử: nếu đúng hoặc thấp hơn dự báo, xác suất tăng lãi suất tháng 1 có thể hạ nhiệt; nếu nóng hơn, mức định giá trên 80% sẽ được củng cố.",
   "<strong>2) Trump và Bộ Tài chính.</strong> Tại G20 ở Doral, ông Trump liên tiếp ký thỏa thuận thương mại với Ấn Độ và Việt Nam theo cùng một khuôn mẫu: đối tác xóa thuế, cam kết mua hàng Mỹ (nông sản, Boeing, thiết bị quốc phòng), còn mức thuế Mỹ áp lên hàng của họ được để ngỏ chờ kết quả điều tra dư thừa công suất, dự kiến chốt đầu năm 2027 (Reuters). Cách làm này giúp Nhà Trắng có thêm thành tích về mua hàng nhưng vẫn giữ đòn bẩy thuế quan, nên rủi ro chính sách thương mại chưa thực sự biến mất. Song song, ông Trump nói muốn “giải quyết xong Iran” và sẽ chiêu đãi ông Tập Cận Bình sau hội nghị; với ngân sách tạm thời đã được ký đến 19/3, trọng tâm của chính quyền trong ngắn hạn là thương mại và Trung Đông hơn là tài khóa.",
   "<strong>3) Việt Nam.</strong> Thỏa thuận thương mại Việt – Mỹ được ký rạng sáng 15/12 (giờ Việt Nam) là tin tích cực về tâm lý, với các hợp đồng 19,2 tỷ USD và cam kết xóa thuế với hàng Mỹ, nhưng điểm mấu chốt cho xuất khẩu là mức thuế Mỹ áp lên hàng Việt Nam vẫn chưa được chốt và có thể chỉ rõ vào đầu năm 2027, nên thị trường nhiều khả năng phản ứng thận trọng thay vì hưng phấn kéo dài. VN-Index đóng cửa 14/12 ở 1.662,02 điểm (+0,12%), cao hơn 0,25% so với 07/12, với khối ngoại bán ròng khoảng 400 tỷ đồng trên HOSE. Về thanh khoản, NHNN bơm ròng 9.290,88 tỷ đồng qua OMO phiên 14/12 (15.541,79 tỷ đồng trúng thầu ở các kỳ hạn 7, 14, 28 và 91 ngày, lãi suất 4,5%; đáo hạn 6.250,91 tỷ đồng), đưa dư cầm cố lên 176.313,57 tỷ đồng. Lãi suất liên ngân hàng phiên 11/12 do NHNN công bố tăng ở mọi kỳ hạn: qua đêm 5,11% (+0,48 điểm phần trăm), 1 tuần 5,12%, 2 tuần 5,37% và 1 tháng 7,76%, cho thấy thanh khoản cuối năm đang căng hơn và lý giải vì sao NHNN quay lại bơm ròng. Theo chuỗi truyền dẫn Fed → lợi suất Mỹ → USD → dòng vốn → USD/VND → dư địa NHNN, việc DXY lên đỉnh 21 tháng tiếp tục gây sức ép lên tỷ giá trung tâm (kỷ lục 25.704 đồng ngày 14/12), nên dư địa nới lỏng lãi suất trong nước vẫn hẹp.",
   "<strong>4) Nhật Bản.</strong> Nikkei 225 mở cửa giảm 0,51% xuống 58.385,30 điểm sau phiên tăng gần 2% hôm qua, theo đà bán cổ phiếu công nghệ ở Mỹ, trong khi lợi suất trái phiếu chính phủ Nhật 10 năm ở khoảng 2,52%. USD/JPY quanh 161.82 cho thấy kỳ vọng BOJ tăng lãi suất lên 1,50% ngày 18/12, dù đã được củng cố bởi Tankan quý 4 mạnh nhất kể từ năm 1991, vẫn chưa đủ để đảo chiều chênh lệch lãi suất với Mỹ. Nếu BOJ tăng lãi suất kèm tín hiệu tiếp tục thắt chặt, đồng yên có thể hồi mạnh và gây áp lực lên các giao dịch vay yên để đầu tư (carry trade), một rủi ro cần theo dõi với tài sản rủi ro toàn cầu.",
   "<strong>5) Trung Quốc.</strong> Trung Quốc công bố sản xuất công nghiệp, bán lẻ và đầu tư tài sản cố định tháng 11 lúc 09:00 sáng nay (giờ Việt Nam), sau khi Hang Seng tăng 0,47% và Shanghai Composite tăng 0,10% trong phiên 14/12. Bên lề G20, ông Trump sẽ chiêu đãi ông Tập Cận Bình vào sáng 16/12 giờ Việt Nam, nhưng Bloomberg cho biết quan chức Mỹ hạ thấp kỳ vọng về thông báo mới, trong khi thỏa thuận đình chiến thuế quan hết hạn vào tháng 1. Số liệu tháng 11 yếu sẽ củng cố kỳ vọng Bắc Kinh tăng kích thích, còn nếu cuộc gặp dẫn tới gia hạn đình chiến thì đó sẽ là yếu tố hỗ trợ chuỗi cung ứng châu Á, trong đó có Việt Nam.",
   "<strong>6) Vĩ mô khác.</strong> Giá dầu gần như đi ngang, với Brent chốt 84,78 USD/thùng và WTI quanh 77,23 USD, khi các vụ tàu trúng thủy lôi ở Hormuz, lời đe dọa của Iran và UAV Houthi nhắm vào Riyadh chỉ đủ cân bằng lo ngại dư cung; so với 07/12, Brent vẫn thấp hơn 5,68%. Vàng giảm về 3.673 USD/oz (−1,52% so với 11/12) và Bitcoin lùi về khoảng 45.624 USD (−4,84% trong 24 giờ), phản ánh việc USD mạnh đang hút dòng tiền khỏi cả tài sản phòng thủ lẫn tài sản đầu cơ. Ở châu Âu, STOXX 600 −0,23% và FTSE −0,31% trong phiên 14/12, trước khi ECB và BoE cùng công bố quyết định vào 17/12 với dự báo tăng 25 điểm cơ bản.",
   "<strong>7) Kịch bản 24–72 giờ.</strong> Kịch bản cơ sở (khoảng 50%): PPI tối nay giảm nhẹ đúng dự báo, kết quả của Oracle giúp nhóm công nghệ hồi kỹ thuật, lợi suất 10 năm dao động 4,80–4,90% và DXY đi ngang quanh 105,5–106; VN-Index giằng co quanh 1.650–1.680 điểm khi nhà đầu tư cân nhắc thỏa thuận Việt – Mỹ với mức thuế chưa rõ. Kịch bản tích cực (khoảng 25%): PPI giảm sâu hơn dự báo, CME hạ xác suất tăng lãi suất tháng 1 xuống dưới 70%, USD hạ nhiệt và cuộc gặp Trump – Tập phát tín hiệu gia hạn đình chiến, giúp VN-Index thử lại 1.680–1.700 điểm. Kịch bản tiêu cực (khoảng 25%): PPI nóng, DXY vượt 106, cổ phiếu ngân hàng và AI tiếp tục bị bán, hoặc căng thẳng Hormuz leo thang thành tấn công trực tiếp vào cơ sở dầu vùng Vịnh, khiến VN-Index lùi về 1.630–1.645 điểm và áp lực tỷ giá tăng. Các kịch bản chỉ mang tính tham khảo, không phải khuyến nghị đầu tư."
  ]
 },
 "trading": {
  "badge": "Chiến lược Trading",
  "title": "Chiến lược Trading · Sáng T3 15/12/2026",
  "body": "<strong>Bối cảnh:</strong> Việt Nam và Mỹ đã ký thỏa thuận thương mại nhưng mức thuế Mỹ áp lên hàng Việt Nam chưa được chốt; Phố Wall giảm hơn 1% với cổ phiếu ngân hàng và chip bị bán, DXY lên 105,92 (đỉnh 21 tháng), trong khi hợp đồng tương lai Mỹ hồi nhẹ nhờ Oracle. Trong nước, NHNN bơm ròng 9.291 tỷ đồng nhưng lãi suất liên ngân hàng qua đêm đã lên 5,11% và kỳ hạn 1 tháng 7,76%. <strong>Trọng tâm 24–72 giờ:</strong> phản ứng của thị trường với thỏa thuận Việt – Mỹ trong phiên hôm nay, số liệu tháng 11 của Trung Quốc lúc 09:00, PPI Mỹ lúc 20:30, bữa tối Trump – Tập sáng 16/12, rồi ECB, BoE ngày 17/12 và BOJ ngày 18/12. <strong>Việt Nam:</strong> 1.650–1.660 điểm là hỗ trợ gần, 1.630–1.645 là hỗ trợ kế tiếp; 1.680 rồi 1.700 là kháng cự. Nhóm xuất khẩu, khu công nghiệp, cảng biển và hàng không có thể biến động mạnh đầu phiên theo tin thỏa thuận, nhưng do mức thuế chưa rõ, đà tăng cần được xác nhận bằng thanh khoản và dòng tiền khối ngoại; nhóm ngân hàng chịu thêm sức ép từ lãi suất liên ngân hàng tăng. <strong>Quản trị rủi ro:</strong> tránh mua đuổi khi giá mở cửa tăng mạnh theo tin, ưu tiên quan sát 30–60 phút đầu phiên, giữ tỷ trọng vừa phải trước PPI và chuỗi họp ngân hàng trung ương, đặt mức dừng lỗ theo kế hoạch cá nhân và theo dõi sát DXY, tỷ giá trung tâm cùng lãi suất liên ngân hàng. Nội dung chỉ mang tính tham khảo, không phải khuyến nghị đầu tư."
 },
 "sources": "Nguồn: CNBC, Reuters (qua Yahoo Finance), AP, MarketWatch, Morningstar (Dow Jones), Investing.com, FXStreet, Bloomberg, Al Jazeera, Mehr, Arab News, Yonhap, CME FedWatch (qua CNBC), Ngân hàng Nhà nước (qua tygiachoden.com), Dữ Liệu Kinh Tế, Thời báo Tài chính Việt Nam, VietnamPlus, HOSE, Vietcombank, SJC. Không phải khuyến nghị đầu tư.",
 "bottomLine": [
  {
   "text": "Fed 4,00–4,25%; CME gần 83% khả năng tăng 25bp tháng 1; 10Y 4,853% (−3bp so với 11/12); DXY 105,92 (+0,39%), đỉnh 21 tháng.",
   "tone": "neg"
  },
  {
   "text": "Mỹ 14/12: S&P 500 −1,15% (6.984,58), Nasdaq −1,18%, Dow −1,01%, SOX −3,07%; ETF ngân hàng giảm 11 phiên liên tiếp; VIX 24,61.",
   "tone": "neg"
  },
  {
   "text": "Oracle vượt kỳ vọng (doanh thu 22,09 tỷ USD, +38%; hạ tầng đám mây +146%); hợp đồng tương lai S&P +0,36%, Nasdaq 100 +0,39%; PPI tháng 11 lúc 20:30 tối nay.",
   "tone": "neu"
  },
  {
   "text": "Brent 84,78 USD (chốt 14/12, đi ngang) dù Iran nói tám tàu trúng mìn ở Hormuz; vàng 3.673 USD/oz (−1,52%); Bitcoin ~45.624 USD (−4,84%).",
   "tone": "neu"
  },
  {
   "text": "Châu Á mở cửa giảm: Nikkei −0,51%, Kospi −0,51%; Trung Quốc công bố số liệu tháng 11 lúc 09:00.",
   "tone": "neg"
  },
  {
   "text": "Việt Nam – Mỹ ký thỏa thuận thương mại (19,2 tỷ USD hợp đồng, Việt Nam xóa thuế hàng Mỹ), mức thuế Mỹ với hàng Việt Nam chờ chốt đầu 2027.",
   "tone": "pos"
  },
  {
   "text": "VN-Index 1.662,02 (đóng 14/12, +0,12%); NHNN bơm ròng 9.291 tỷ (OMO 14/12, 4,5%), dư cầm cố 176.314 tỷ; LNH 11/12: 5,11 / 5,12 / 5,37 / 7,76%.",
   "tone": "neu"
  },
  {
   "text": "Tỷ giá trung tâm 25.704 (14/12, kỷ lục); Vietcombank 25.800–26.180; vàng SJC 131,5–135,5 triệu đồng/lượng.",
   "tone": "neu"
  }
 ],
 "catalysts": [
  {
   "when": "15/12 09:00",
   "what": "Trung Quốc công bố sản xuất công nghiệp, bán lẻ, đầu tư tháng 11"
  },
  {
   "when": "15/12",
   "what": "Hết hạn khóa bán cổ phiếu sau IPO của Anthropic (tối đa 229 triệu cổ phiếu)"
  },
  {
   "when": "15/12 20:30",
   "what": "Mỹ công bố PPI tháng 11 (dự báo −0,1% so với tháng trước, 6% so với cùng kỳ)"
  },
  {
   "when": "16/12 sáng",
   "what": "Ông Trump chiêu đãi ông Tập Cận Bình sau G20; thỏa thuận đình chiến thuế quan hết hạn tháng 1"
  },
  {
   "when": "17/12",
   "what": "ECB và BoE công bố quyết định, dự báo cùng tăng 25bp; KQKD Micron"
  },
  {
   "when": "17–18/12",
   "what": "BOJ họp chính sách, được kỳ vọng tăng lãi suất lên 1,50%"
  },
  {
   "when": "Đầu 2027",
   "what": "Mỹ dự kiến chốt mức thuế với hàng Việt Nam sau điều tra dư thừa công suất"
  },
  {
   "when": "26–27/01",
   "what": "FOMC tiếp theo; CME định giá gần 83% khả năng tăng 25bp"
  }
 ],
 "footer": {
  "left": "Macro Eco · Bản tin vĩ mô sáng · 15/12/2026",
  "source": "Fed · U.S. Treasury · NHNN · HOSE · Vietcombank/SJC — Không phải khuyến nghị đầu tư."
 }
};
