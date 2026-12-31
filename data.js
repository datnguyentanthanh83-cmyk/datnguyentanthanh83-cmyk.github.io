window.MACRO_DATA = {
  "meta": {
    "title": "Macro Markets Dashboard",
    "subtitle": "Theo dõi hàng ngày · Lãi suất · Tỷ giá · Tài sản rủi ro · Châu Á",
    "dateLabel": "T5 sáng · 31/12/2026",
    "asOf": "Bản sáng · khung 19:45 thứ Tư 30/12 – 07:30 thứ Năm 31/12/2026 (giờ VN)",
    "schedule": "Lịch cập nhật: Sáng ~07:30 (T2–T7) · Tối ~19:30 (T2–T6)"
  },
  "cards": [
    {
      "title": "US Rates & Fed",
      "cols": [
        "Chỉ số",
        "Kỳ gần nhất",
        "Kỳ trước"
      ],
      "rows": [
        {
          "name": "Fed funds (FOMC 09/12 · 28/10)",
          "day": "4.00–4.25%",
          "dayClass": "down",
          "week": "3.75–4.00%",
          "weekClass": "flat"
        },
        {
          "name": "Phiếu bầu (09/12 · 28/10)",
          "day": "12–0 (tăng 25bp)",
          "dayClass": "val",
          "week": "10–2 (tăng 25bp)",
          "weekClass": "val"
        },
        {
          "name": "Dot plot cuối 2027 (09/12 · 16/09)",
          "day": "4.625%",
          "dayClass": "down",
          "week": "4.125%",
          "weekClass": "flat"
        },
        {
          "name": "ZQ/FedWatch T1/2027 (+25bp)",
          "day": "84% (ZQ 31/12)",
          "dayClass": "down",
          "week": "84% (ZQ 29/12)",
          "weekClass": "flat"
        },
        {
          "name": "GDP Q3/2026 final (23/12 · Q2)",
          "day": "+4.3% QoQ ann.",
          "dayClass": "down",
          "week": "+2.2% (Q2/2026)",
          "weekClass": "flat"
        },
        {
          "name": "Đơn trợ cấp thất nghiệp (19/12 · TB 4T)",
          "day": "181k (dự báo 190k)",
          "dayClass": "down",
          "week": "184.5k (đáy từ 1969)",
          "weekClass": "flat"
        },
        {
          "name": "Đơn hàng lâu bền T11 (23/12 · NFP T11)",
          "day": "−1.6% MoM",
          "dayClass": "up",
          "week": "NFP T11: +112k",
          "weekClass": "flat"
        }
      ],
      "news": "Biên bản FOMC công bố lúc 02:00 giờ VN ngày 31/12 cho thấy gần như toàn bộ thành viên cho rằng có thể cần tiếp tục tăng lãi suất; 12 thành viên biểu quyết nhất trí tăng 25 điểm cơ bản trong tháng 12. Đến 07:20 giờ VN ngày 31/12, Frenzy Capital vẫn ghi nhận 84% khả năng tăng thêm 25 điểm cơ bản vào tháng 1/2027, so với 86% một tuần trước, còn CNBC dẫn CME FedWatch ở mức 85%."
    },
    {
      "title": "US Bond Yields",
      "cols": [
        "Chỉ số",
        "Δ ngày (chốt 30/12)",
        "Δ tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "2Y UST (4.839%)",
          "day": "−2.5bp",
          "dayClass": "up",
          "week": "+2.4bp",
          "weekClass": "down"
        },
        {
          "name": "10Y UST (5.056%)",
          "day": "−0.8bp",
          "dayClass": "up",
          "week": "+7.7bp",
          "weekClass": "down"
        },
        {
          "name": "30Y UST (5.472%)",
          "day": "+1.2bp",
          "dayClass": "down",
          "week": "+10.0bp",
          "weekClass": "down"
        },
        {
          "name": "2s10s (+21.7bp)",
          "day": "+1.7bp",
          "dayClass": "up",
          "week": "+5.3bp",
          "weekClass": "up"
        }
      ],
      "news": "Trong phiên 30/12, lợi suất 2 năm và 10 năm giảm nhẹ trong khi lợi suất 30 năm tăng; so sánh được tính giữa mức đóng cửa ngày 30/12 và 29/12 theo CNBC. Đến 06:30 giờ VN sáng 31/12, lợi suất tăng trở lại, với kỳ hạn 2 năm ở 4,852%, 10 năm ở 5,076% và 30 năm ở 5,489%."
    },
    {
      "title": "DXY",
      "cols": [
        "Chỉ số",
        "% ngày (chốt 30/12)",
        "% tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "DXY (106.981)",
          "day": "+0.16%",
          "dayClass": "down",
          "week": "+0.65%",
          "weekClass": "down"
        }
      ],
      "news": "Theo Yahoo Finance, DXY tăng lên 106,981 trong phiên 30/12; CNBC hiển thị mức làm tròn 107,00 và chưa cung cấp biến động ngày. Đồng USD được hỗ trợ bởi kỳ vọng Fed tiếp tục thắt chặt."
    },
    {
      "title": "Inflation",
      "cols": [
        "Chỉ số",
        "Actual",
        "Prev"
      ],
      "rows": [
        {
          "name": "CPI MoM",
          "day": "−0.1%",
          "dayClass": "flat",
          "week": "+0.4%",
          "weekClass": "flat"
        },
        {
          "name": "CPI YoY",
          "day": "+3.7%",
          "dayClass": "flat",
          "week": "+3.7%",
          "weekClass": "flat"
        },
        {
          "name": "CPI lõi MoM",
          "day": "+0.2%",
          "dayClass": "flat",
          "week": "+0.3%",
          "weekClass": "up"
        },
        {
          "name": "CPI lõi YoY",
          "day": "+2.9%",
          "dayClass": "flat",
          "week": "+2.6%",
          "weekClass": "flat"
        },
        {
          "name": "PCE MoM (BEA 23/12 · cons +0.1%)",
          "day": "+0.1%",
          "dayClass": "up",
          "week": "+0.3%",
          "weekClass": "flat"
        },
        {
          "name": "PCE YoY (BEA 23/12 · cons +3.7%)",
          "day": "+3.8%",
          "dayClass": "down",
          "week": "+3.9%",
          "weekClass": "flat"
        },
        {
          "name": "PCE lõi MoM (BEA 23/12 · cons +0.2%)",
          "day": "+0.2%",
          "dayClass": "up",
          "week": "+0.3%",
          "weekClass": "flat"
        },
        {
          "name": "PCE lõi YoY (BEA 23/12 · cons +3.4%)",
          "day": "+3.4%",
          "dayClass": "down",
          "week": "+3.3%",
          "weekClass": "flat"
        }
      ],
      "news": "Không có số liệu lạm phát mới của Mỹ qua đêm. CPI tháng 11 giảm 0,1% so với tháng trước nhưng vẫn tăng 3,7% so với cùng kỳ; PCE lõi tháng 11 tăng 0,2% so với tháng trước và 3,4% so với cùng kỳ. Biên bản FOMC cho thấy phần lớn thành viên đánh giá tiến trình giảm lạm phát đã đình trệ."
    },
    {
      "title": "Equities & Risk",
      "cols": [
        "Chỉ số",
        "% ngày (Mỹ: chốt 30/12)",
        "% tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "S&P 500 (7,331.44)",
          "day": "−0.84%",
          "dayClass": "down",
          "week": "+0.41%",
          "weekClass": "up"
        },
        {
          "name": "Nasdaq (24,729.82)",
          "day": "−0.83%",
          "dayClass": "down",
          "week": "−0.64%",
          "weekClass": "down"
        },
        {
          "name": "Dow (49,962.51)",
          "day": "−0.98%",
          "dayClass": "down",
          "week": "+0.78%",
          "weekClass": "up"
        },
        {
          "name": "Russell 2000 (2,645.18)",
          "day": "−1.53%",
          "dayClass": "down",
          "week": "−1.56%",
          "weekClass": "down"
        },
        {
          "name": "SOX (9,491.35)",
          "day": "−1.49%",
          "dayClass": "down",
          "week": "−6.90%",
          "weekClass": "down"
        },
        {
          "name": "VIX (16.82)",
          "day": "+8.17%",
          "dayClass": "down",
          "week": "−3.28%",
          "weekClass": "up"
        },
        {
          "name": "BTC ($50,311 · 07:22)",
          "day": "+5.05%",
          "dayClass": "up",
          "week": "+10.41%",
          "weekClass": "up"
        }
      ],
      "news": "Chứng khoán Mỹ giảm phiên thứ ba liên tiếp khi cổ phiếu công nghệ và nhóm vốn hóa nhỏ chịu sức ép; Bitcoin tăng ngược chiều lên khoảng 50.311 USD. Euro Stoxx 50 đóng cửa ngày 30/12 tăng +0,23% lên 6.311,32 điểm. Sáng 31/12 giờ VN, hợp đồng tương lai S&P 500 giảm 0,10% và Dow Jones giảm 0,06%."
    },
    {
      "title": "Oil & Commodities",
      "cols": [
        "Tài sản",
        "% ngày (chốt 30/12)",
        "% tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "WTI HĐ T2 ($76.36)",
          "day": "−3.26%",
          "dayClass": "down",
          "week": "−6.02%",
          "weekClass": "down"
        },
        {
          "name": "Brent HĐ T2 ($87.03)",
          "day": "−2.62%",
          "dayClass": "down",
          "week": "−3.32%",
          "weekClass": "down"
        },
        {
          "name": "Vàng COMEX ($3,533.60)",
          "day": "−0.86%",
          "dayClass": "down",
          "week": "−3.92%",
          "weekClass": "down"
        },
        {
          "name": "Bạc COMEX ($40.57)",
          "day": "−2.18%",
          "dayClass": "down",
          "week": "−7.23%",
          "weekClass": "down"
        }
      ],
      "news": "Dầu giảm mạnh ngày 30/12 do tồn kho dầu thô Mỹ theo EIA tăng 4,96 triệu thùng, trái với dự báo giảm 2,1 triệu thùng; Brent tháng 2 hết hạn ngày 30/12 tất toán ở 87,03 USD, còn Brent tháng 3 tất toán ở 84,32 USD. Đầu phiên mới sáng 31/12 giờ VN, WTI tháng 2 hồi phục lên 77,26 USD và vàng COMEX ở mức 3.531,8 USD/ounce."
    },
    {
      "title": "Asia / Việt Nam / EM",
      "cols": [
        "Chỉ số",
        "Ngày 30/12 / mới nhất",
        "Tuần / số dư"
      ],
      "rows": [
        {
          "name": "VN-Index (1.574,46)",
          "day": "+0.18%",
          "dayClass": "up",
          "week": "−4.20%",
          "weekClass": "down"
        },
        {
          "name": "USD/VND VCB (25.950)",
          "day": "0đ vs tối 30/12",
          "dayClass": "flat",
          "week": "−110đ vs 18/12",
          "weekClass": "up"
        },
        {
          "name": "OMO ròng (28/12)",
          "day": "+6.960 tỷ",
          "dayClass": "up",
          "week": "Dư 195.369 tỷ",
          "weekClass": "flat"
        },
        {
          "name": "LNH qua đêm (29/12)",
          "day": "0.49% (−1,12 đpt)",
          "dayClass": "up",
          "week": "−1,15 đpt vs 18/12",
          "weekClass": "up"
        }
      ],
      "news": "Trước phiên cuối năm 31/12, số liệu mới nhất của VN-Index vẫn là phiên 30/12, khi khối ngoại mua ròng hơn 232 tỷ đồng trên HOSE. NHNN bơm mới 20.672,20 tỷ đồng qua OMO ngày 30/12 với lãi suất 4,5%; số liệu ròng mới nhất là ngày 28/12. Lãi suất liên ngân hàng ngày 29/12: qua đêm 0,49%, 1 tuần 11,07%, 2 tuần 9,34% và 1 tháng 9,71%; tỷ giá trung tâm ngày 30/12 là 25.702 đồng/USD."
    },
    {
      "title": "Asia Markets",
      "cols": [
        "Chỉ số",
        "% ngày (chốt 30/12)",
        "% tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "Nikkei 225 (61,060.46)",
          "day": "+0.50%",
          "dayClass": "up",
          "week": "+0.96%",
          "weekClass": "up"
        },
        {
          "name": "KOSPI (5,177.80)",
          "day": "−1.16%",
          "dayClass": "down",
          "week": "+0.53%",
          "weekClass": "up"
        },
        {
          "name": "Shanghai (3,583.57)",
          "day": "+0.59%",
          "dayClass": "up",
          "week": "−1.01%",
          "weekClass": "down"
        },
        {
          "name": "Shenzhen (10,324.18)",
          "day": "+0.06%",
          "dayClass": "up",
          "week": "−3.72%",
          "weekClass": "down"
        },
        {
          "name": "Hang Seng (22,723.81)",
          "day": "+1.01%",
          "dayClass": "up",
          "week": "+3.25%",
          "weekClass": "up"
        },
        {
          "name": "Taiex (39,075.91)",
          "day": "+0.78%",
          "dayClass": "up",
          "week": "+1.65%",
          "weekClass": "up"
        }
      ],
      "news": "Bảng giữ mức đóng cửa ngày 30/12 vì các thị trường lớn trong khu vực chưa mở cửa phiên 31/12. Hợp đồng tương lai Hang Seng ở mức 22.599 điểm theo CNBC, thấp hơn giá đóng cửa; Nhật Bản và Hàn Quốc đã kết thúc năm giao dịch, còn Hong Kong đóng cửa sớm hôm nay."
    },
    {
      "title": "FX — Majors",
      "cols": [
        "Cặp",
        "Mức 07:22 31/12",
        "% vs 19:43 30/12"
      ],
      "rows": [
        {
          "name": "EUR/USD (tuần −0.62%)",
          "day": "1.0598",
          "dayClass": "val",
          "week": "−0.08%",
          "weekClass": "down"
        },
        {
          "name": "GBP/USD (tuần −0.58%)",
          "day": "1.2697",
          "dayClass": "val",
          "week": "−0.13%",
          "weekClass": "down"
        },
        {
          "name": "AUD/USD (tuần −0.27%)",
          "day": "0.6472",
          "dayClass": "val",
          "week": "−0.11%",
          "weekClass": "down"
        },
        {
          "name": "USD/JPY (tuần +0.52%)",
          "day": "162.34",
          "dayClass": "val",
          "week": "−0.10%",
          "weekClass": "down"
        }
      ],
      "news": "So với tối 30/12, euro, bảng Anh và đô la Úc tiếp tục giảm so với USD, trong khi đồng yên tăng giá nhẹ. Lợi suất trái phiếu chính phủ Nhật 10 năm mới nhất là 2,791%."
    }
  ],
  "geoNews": {
    "title": "Địa chính trị · Tin quan trọng (24h)",
    "items": [
      {
        "tag": "Mỹ – Iran",
        "when": "31/12 · investingLive dẫn Axios / CBS",
        "headline": "Ông Trump cân nhắc nối lại các đợt tấn công lớn vào Iran trong vài ngày tới",
        "summary": "Theo Axios, ông Trump dự kiến họp với nhóm an ninh quốc gia tại Mar-a-Lago vào tối thứ Tư 30/12 giờ Mỹ khi cân nhắc nối lại các hoạt động quân sự lớn chống Iran trong vài ngày tới, sớm hơn khung thời gian vài tuần được đưa tin một ngày trước. Danh sách dự kiến tham dự có Phó Tổng thống JD Vance, Ngoại trưởng Marco Rubio và Bộ trưởng Quốc phòng Pete Hegseth. Chưa có thông tin về quyết định cuối cùng; nếu Mỹ tấn công trở lại, giá dầu có thể tăng nhanh trong bối cảnh thanh khoản cuối năm thấp.",
        "url": "https://investinglive.com/commodities/trump-weighs-resuming-major-iran-strikes-in-days-as-security-team-meets/"
      },
      {
        "tag": "Eo biển Hormuz · Iran",
        "when": "31/12 · straits.live / hormuz.now",
        "headline": "Iran tiếp tục tuyên bố tàu dầu trúng thủy lôi tại Hormuz trong lúc lưu lượng tàu vẫn bị hạn chế",
        "summary": "Bản tin ngày 31/12 của straits.live ghi nhận Hải quân Iran, qua Press TV, tuyên bố thêm hai tàu dầu tắt tín hiệu theo dõi đã trúng thủy lôi khi tìm cách rời eo biển Hormuz; chưa có cơ quan hàng hải nào xác nhận các tuyên bố về thủy lôi. Theo hormuz.now lúc 07:20 giờ VN ngày 31/12, có 3 tàu thương mại bật tín hiệu AIS qua eo biển trong 24 giờ qua, trung bình 7 ngày là 7,3 lượt/ngày so với 84,8 lượt/ngày trước khủng hoảng, và 294 tàu đang chờ bên ngoài eo biển. Dù vậy, theo dữ liệu Kpler, xuất khẩu dầu thô và nhiên liệu từ Trung Đông tháng 12 vẫn đạt khoảng 23,8 triệu thùng/ngày nhờ chuyển tải giữa các tàu và đường ống.",
        "url": "https://straits.live/briefs/2026-12-31"
      },
      {
        "tag": "Saudi Arabia · Houthi · Biển Đỏ",
        "when": "30–31/12 · Khaleej Times / UKMTO 280-26",
        "headline": "Liên quân do Saudi Arabia dẫn đầu cho biết một vật thể do Houthi phóng đã rơi xuống Jazan",
        "summary": "Khaleej Times đưa tin liên quân do Saudi Arabia dẫn đầu cho biết một vật thể do Houthi phóng đã rơi xuống Jazan ngày 30/12; liên quân cũng tuyên bố đã đánh chặn hai máy bay không người lái và hai tên lửa hành trình do Houthi phóng về phía Saudi Arabia. Trước đó, cảnh báo 280-26 của UKMTO ghi nhận một tàu dầu tại nhà máy lọc dầu Jazan bị vật thể bay không xác định bắn trúng lúc 08:46 giờ VN ngày 30/12; thủy thủ đoàn an toàn và chưa có tác động môi trường. Các sự cố này làm tăng rủi ro đối với tuyến xuất khẩu qua Biển Đỏ, vốn đang giúp Saudi Arabia giảm phụ thuộc vào Hormuz.",
        "url": "https://www.khaleejtimes.com/world/mena/us-israel-iran-saudi-arabia-yemen-war-live-updates-december-30-2026"
      },
      {
        "tag": "Vịnh Oman · Fujairah",
        "when": "30/12 · UKMTO 281-26",
        "headline": "Tàu chở ôtô bốc cháy sau khi bị bắn trúng ngoài khơi Fujairah",
        "summary": "Theo cảnh báo 281-26 của UKMTO, một nguồn bên thứ ba báo cáo lúc 14:00 giờ VN ngày 30/12, một tàu chở ôtô đã bị vật thể bay không xác định bắn trúng và bốc cháy tại vị trí cách Fujairah 5 hải lý về phía đông. Thông báo chưa nêu tình trạng thủy thủ đoàn. Fujairah là điểm cuối của đường ống giúp Các Tiểu vương quốc Ả Rập Thống nhất đưa dầu ra ngoài mà không phải qua eo biển Hormuz.",
        "url": "https://www.ukmto.org/-/media/ukmto/products/20261230-ukmto_warning_281_26.pdf"
      },
      {
        "tag": "Mỹ · Cuba",
        "when": "30/12 · CNBC / Khaleej Times",
        "headline": "Ông Trump gây sức ép lên Cuba sau các cuộc không kích của Mỹ tại Havana",
        "summary": "Ông Trump tuyên bố sự kiên nhẫn của Mỹ đối với chính quyền Cuba có giới hạn, trong khi Tổng thư ký Liên Hợp Quốc lên án các cuộc không kích của Mỹ. Theo Reuters, thông tin tình báo của Israel cho thấy Iran đã chuyển máy bay không người lái tới Cuba. Việc Mỹ đồng thời mở rộng sức ép ở nhiều khu vực làm gia tăng bất định địa chính trị và có thể hỗ trợ nhu cầu nắm giữ USD an toàn.",
        "url": "https://www.cnbc.com/2026/12/30/us-cuba-attack-trump-un.html"
      },
      {
        "tag": "Somalia · An ninh hàng hải",
        "when": "30/12 · UKMTO 282-26",
        "headline": "UKMTO cảnh báo tàu cá bị cướp ngoài khơi Somalia",
        "summary": "Cảnh báo 282-26 công bố ngày 30/12 ghi nhận muộn việc 8 đối tượng vũ trang, được cho là cướp biển, đã chiếm một thuyền buồm đánh cá ngoài khơi Durdura, Somalia, lúc 18:00 giờ VN ngày 29/12. UKMTO lưu ý sự việc có thể báo hiệu hoạt động cướp biển rộng hơn trong khu vực. Tính đến sáng 31/12, chưa tìm thấy cảnh báo mới nào sau 282-26 trong đợt kiểm tra các thông báo của UKMTO.",
        "url": "https://www.ukmto.org/-/media/ukmto/products/20261230-ukmto_warning_282-26.pdf"
      }
    ]
  },
  "aiNews": {
    "title": "Tin AI · 24h",
    "window": "24h gần nhất",
    "items": [
      {
        "tag": "An toàn AI · Google",
        "when": "29/12",
        "headline": "Google nói tin tặc đã lấy mã của hai mô hình Gemini 4",
        "summary": "Google cho biết trong hai ngày 24 và 25/12, kẻ tấn công lợi dụng lỗ hổng liên quan tới thông tin đăng nhập của một nhân viên để vào một môi trường thử nghiệm đám mây tách biệt và sao chép mã của Gemini 4 Hydrogen và Gemini 4 Carbon. Google nói chưa thấy dấu hiệu dữ liệu khách hàng hay dữ liệu huấn luyện bị truy cập (Engadget, 23:10 ICT 29/12/2026: https://www.engadget.com/2358887/google-says-a-hacker-stole-code-from-two-of-its-gemini-ai-models/; AP qua Los Angeles Times, 04:49 ICT 30/12/2026: https://www.latimes.com/business/story/2026-12-29/stocks-close-lower-on-wall-street-as-another-pullback-in-big-tech-shares-weighs-on-market). Tác động: Theo AP, cổ phiếu Alphabet đóng cửa giảm 1,6%.",
        "url": "https://www.engadget.com/2358887/google-says-a-hacker-stole-code-from-two-of-its-gemini-ai-models/"
      },
      {
        "tag": "Chip AI · Nvidia",
        "when": "30/12",
        "headline": "Reuters: Nvidia chịu cạnh tranh ngày càng lớn từ chính các khách hàng lớn",
        "summary": "Một tháng sau khi Jensen Huang rời ghế CEO rồi quay lại, một số khách hàng lớn đã xem xét các nhà cung cấp khác, trong đó có Google. Reuters dẫn nhận định rằng nguồn vốn bị siết là một nguyên nhân khiến đơn hàng bị hủy tăng lên, dù Nvidia nói nhu cầu vẫn vượt nguồn cung (Yahoo Finance đăng lại Reuters, 00:08 ICT 30/12/2026: https://finance.yahoo.com/technology/ai/articles/nvidias-grip-ai-market-loosens-170325560.html; AP qua Los Angeles Times, 04:49 ICT 30/12/2026: https://www.latimes.com/business/story/2026-12-29/stocks-close-lower-on-wall-street-as-another-pullback-in-big-tech-shares-weighs-on-market). Tác động: Theo AP, Nvidia giảm 1,2%. Cổ phiếu chip gần đây giảm khi Mỹ chuẩn bị áp dụng luật hạn chế thêm việc Trung Quốc tiếp cận chip tiên tiến.",
        "url": "https://finance.yahoo.com/technology/ai/articles/nvidias-grip-ai-market-loosens-170325560.html"
      },
      {
        "tag": "Mỹ · Chính sách AI",
        "when": "29/12",
        "headline": "Lãnh đạo các hãng AI lớn sẽ điều trần trước Hạ viện Mỹ ngày 9/2/2027",
        "summary": "Elon Musk, Sam Altman, Sundar Pichai và Mark Zuckerberg nằm trong nhóm sẽ điều trần trước Ủy ban Năng lượng và Thương mại Hạ viện. Ông Frank Pallone, người sắp làm chủ tịch ủy ban, công bố phiên điều trần hôm thứ Ba (Reuters, 29/12/2026: https://www.reuters.com/world/us-house-panel-sets-february-hearing-with-leading-ai-executives-2026-12-29/; Ủy ban Năng lượng và Thương mại Hạ viện, phe Dân chủ, 29/12/2026: https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos). Tác động: Reuters gọi đây là phép thử đầu tiên cho mức độ quyết liệt của đảng Dân chủ trong việc quản lý AI. Nguồn không nêu phản ứng giá.",
        "url": "https://www.reuters.com/world/us-house-panel-sets-february-hearing-with-leading-ai-executives-2026-12-29/"
      },
      {
        "tag": "Chip AI · Trung Quốc",
        "when": "29/12",
        "headline": "Cổ phiếu hãng thiết kế chip Trung Quốc Alkaidsemi tăng 94,3% trong phiên chào sàn Hồng Kông",
        "summary": "Alkaidsemi thiết kế chip cho ô tô, điện tử và nguồn điện. Phần phát hành cho nhà đầu tư cá nhân được đăng ký gấp khoảng 3.371 lần. Cùng ngày, hãng vật liệu pin Kunlun New Energy chào sàn và đóng cửa giảm 15,8% (CNA dẫn Reuters, 08:57 ICT 29/12/2026, cập nhật 16:09 ICT: https://www.channelnewsasia.com/business/chinese-chip-designer-alkaidsemi-ends-up-94-in-hong-kong-debut-kunlun-falls-16-6740521). Tác động: Nhà đầu tư cá nhân ở Hồng Kông vẫn đăng ký mua rất mạnh cổ phiếu chip mới niêm yết.",
        "url": "https://www.channelnewsasia.com/business/chinese-chip-designer-alkaidsemi-ends-up-94-in-hong-kong-debut-kunlun-falls-16-6740521"
      },
      {
        "tag": "Robot AI · Trung Quốc",
        "when": "29/12",
        "headline": "RobbyAnt, công ty robot do Ant Group thành lập, gọi được 6 tỷ nhân dân tệ",
        "summary": "Vòng Series A có hơn 20 nhà đầu tư. Reuters quy đổi thành 840 triệu USD, Bloomberg quy đổi thành 898 triệu USD. Phần lớn số tiền dùng để phát triển mô hình nền tảng cho robot và đẩy nhanh triển khai thương mại (Bloomberg, 09:00 ICT 29/12/2026: https://www.bloomberg.com/news/articles/2026-12-29/ant-unit-robbyant-raises-898-million-for-humanoid-expansion; Reuters, 29/12/2026: https://www.reuters.com/world/asia-pacific/ant-group-founded-ai-firm-robbyant-raises-840-million-funding-round-2026-12-29/; The Information, 09:00 ICT 29/12/2026: https://www.theinformation.com/briefings/ant-groups-robotics-arm-raises-840-million). Tác động: Nguồn không nêu phản ứng giá. Tâm lý nhà đầu tư với mảng robot hình người của Trung Quốc đã nguội đi vài tháng, theo The Information.",
        "url": "https://www.bloomberg.com/news/articles/2026-12-29/ant-unit-robbyant-raises-898-million-for-humanoid-expansion"
      }
    ]
  },
  "comment": {
    "badge": "Nhận định vĩ mô · Sáng thứ Năm 31/12/2026",
    "title": "Biên bản FOMC cứng rắn khiến Phố Wall giảm phiên thứ ba liên tiếp, dầu giảm mạnh do tồn kho Mỹ tăng và VN-Index bước vào phiên cuối năm thận trọng",
    "paragraphs": [
      "1) Fed & Dòng tiền USD: Từ 19:45 thứ Tư 30/12 đến 07:30 thứ Năm 31/12/2026 (giờ Việt Nam), Fed công bố biên bản cuộc họp ngày 8–9/12 vào lúc 02:00 sáng 31/12, cho thấy gần như toàn bộ thành viên cho rằng có thể cần tiếp tục tăng lãi suất; một số ít thành viên không loại trừ mức tăng lớn hơn 25 điểm cơ bản nếu lạm phát không giảm rõ rệt. Fed ưu tiên kiểm soát lạm phát vì phần lớn thành viên đánh giá tiến trình giảm lạm phát đã đình trệ trên diện rộng, do nhu cầu đầu vào cho trung tâm dữ liệu, giá năng lượng và chi phí từ thuế quan, trong khi nền kinh tế vẫn tăng trưởng; vì vậy, đợt tăng lãi suất này xuất phát từ áp lực giá chứ không phải từ một cuộc suy thoái. CPI tháng 11 tăng 3,7% và PCE lõi tháng 11 tăng 3,4% so với cùng kỳ; số đơn xin trợ cấp thất nghiệp gần nhất là 181 nghìn, phản ánh thị trường lao động còn khá vững. Theo Frenzy Capital sáng nay, thị trường vẫn định giá 84% khả năng Fed tăng 25 điểm cơ bản vào tháng 1/2027 từ mức 4,00–4,25%, còn CNBC dẫn CME FedWatch ở mức 85%. Lợi suất chốt phiên 30/12 ở mức 4,839% với kỳ hạn 2 năm (−2,5 điểm cơ bản), 5,056% với kỳ hạn 10 năm (−0,8 điểm cơ bản) và 5,472% với kỳ hạn 30 năm (+1,2 điểm cơ bản); đến 06:30 sáng nay, lợi suất 10 năm tăng lại lên 5,076%. DXY theo Yahoo Finance tăng 0,16% lên 106,981. Lãi suất thực vẫn dương và Fed tiếp tục chủ trương duy trì dự trữ dồi dào; dự trữ ngân hàng tại Fed gần nhất được ghi nhận khoảng 3.006 tỷ USD ngày 23/12, nhưng thanh toán 183 tỷ USD trái phiếu trong ngày 31/12 có thể tạm thời rút bớt tiền khỏi hệ thống. Nhiều thành viên Fed nhận định điều kiện tài chính chưa đủ để hạn chế tổng cầu, dù chi phí vốn cao khiến ngân hàng thận trọng hơn và gây áp lực lên các vị thế dùng đòn bẩy, thể hiện qua mức giảm mạnh hơn của cổ phiếu vốn hóa nhỏ. Chuỗi truyền dẫn từ chính sách này vẫn là lợi suất USD cao và đồng USD mạnh, từ đó hạn chế dòng vốn tới các thị trường mới nổi.",
      "2) Chính quyền Trump & Bộ Tài chính Mỹ: Ngày 30/12, Bộ Tài chính Mỹ công bố thông cáo tổng kết năm 2026, trong đó Bộ trưởng Scott Bessent đánh giá các chính sách thuế, thương mại, năng lượng và cắt giảm quy định của ông Trump đang thúc đẩy tăng trưởng, dẫn mức tăng GDP quý 3 đạt 4,3%. Quan điểm này tương phản với lo ngại của Fed về lạm phát do cầu và thuế quan, đặc biệt khi ông Trump trước đó đã nhiều lần yêu cầu Fed hạ lãi suất. Hôm nay 31/12, Bộ Tài chính Mỹ thanh toán ba đợt trái phiếu vừa đấu giá gồm 69 tỷ USD kỳ hạn 2 năm, 70 tỷ USD kỳ hạn 5 năm và 44 tỷ USD kỳ hạn 7 năm; kỳ hạn 7 năm trúng thầu ở mức 4,985% với tỷ lệ đặt mua 2,30 lần. Lợi suất 30 năm tiếp tục tăng cho thấy nhà đầu tư vẫn đòi hỏi phần bù cao để nắm giữ nợ dài hạn. Từ ngày 01/01/2027, thị trường theo dõi đạo luật hạn chế xuất khẩu chip sang Trung Quốc và thời hạn ông Trump đặt ra cho việc nâng thuế đối với ôtô, phụ tùng và một số mặt hàng của Canada từ 25% lên 50% nếu không đạt thỏa thuận; việc gia hạn thỏa thuận tạm hoãn leo thang thương mại với Trung Quốc vẫn giúp hạn chế một phần rủi ro này.",
      "3) Việt Nam (OMO, LNH, Tỷ giá & VN-Index): Trước phiên giao dịch cuối năm hôm nay 31/12, VN-Index mới nhất đóng cửa ngày 30/12 ở mức 1.574,46 điểm, tăng 2,80 điểm (+0,18%), là phiên tăng thứ hai liên tiếp; tuy nhiên, số mã giảm trên HOSE là 236, nhiều hơn 210 mã tăng, và giá trị giao dịch chỉ khoảng 9.348 tỷ đồng, giảm 34% so với phiên trước. Khối ngoại mua ròng hơn 232 tỷ đồng trên HOSE ngày 30/12, tập trung vào TCB, VNM, HSG và ACB, còn VIC bị bán ròng nhiều nhất. Ngày 30/12, NHNN bơm mới 20.672,20 tỷ đồng qua OMO với lãi suất 4,5%/năm, gồm 15.862,25 tỷ đồng kỳ hạn 5 ngày, 3.087,39 tỷ đồng kỳ hạn 14 ngày, 412,70 tỷ đồng kỳ hạn 28 ngày và 1.309,86 tỷ đồng kỳ hạn 91 ngày, đồng thời không phát hành tín phiếu. Chưa có số liệu đáo hạn để xác định bơm hoặc hút ròng các phiên 29–30/12; phiên gần nhất có dữ liệu đầy đủ là 28/12, khi NHNN bơm ròng 6.960,44 tỷ đồng và số dư cầm cố đạt 195.369 tỷ đồng. Lãi suất liên ngân hàng mới nhất ngày 29/12 ở mức 0,49% qua đêm, 11,07% kỳ hạn 1 tuần, 9,34% kỳ hạn 2 tuần và 9,71% kỳ hạn 1 tháng, cho thấy vốn qua đêm dồi dào nhưng nhu cầu vốn có kỳ hạn qua đầu năm vẫn căng. Tỷ giá trung tâm ngày 30/12 là 25.702 đồng/USD; đến 07:10 sáng 31/12, Vietcombank giữ nguyên mức 25.760 đồng mua chuyển khoản và 26.140 đồng bán ra. Giá vàng miếng SJC mới nhất vẫn là 129,2–133,2 triệu đồng/lượng như chiều 30/12. Đồng USD mạnh và lợi suất Mỹ cao có thể làm chậm dòng vốn ngoại, hạn chế dư địa nới tín dụng của NHNN; trong phiên hôm nay, việc NHNN tiếp tục bù đắp các khoản đáo hạn sẽ quyết định mức độ ổn định của thanh khoản trước kỳ nghỉ.",
      "4) Nhật Bản: Thị trường chứng khoán Tokyo nghỉ giao dịch ngày 31/12, sau khi Nikkei 225 đóng cửa phiên cuối năm 30/12 tăng 0,50% lên 61.060,46 điểm. Trong tối 30/12 giờ VN, USD/JPY có lúc giảm nhanh từ 162,79 xuống 162,05 rồi hồi phục, làm dấy lên đồn đoán Nhật Bản can thiệp hỗ trợ đồng yên nhưng chưa có xác nhận; sáng 31/12, tỷ giá ở mức 162,34. Lợi suất trái phiếu chính phủ Nhật kỳ hạn 10 năm ở mức 2,791%, vẫn cao hơn mức 2,776% của phiên 29/12. Chênh lệch lợi suất lớn giữa Mỹ và Nhật tiếp tục gây áp lực lên đồng yên, trong khi kỳ vọng Ngân hàng Trung ương Nhật Bản tăng lãi suất và nguy cơ can thiệp có thể kích hoạt việc đóng các vị thế vay yên, làm tăng biến động toàn cầu trong kỳ nghỉ.",
      "5) Trung Quốc: Hôm nay Trung Quốc công bố chỉ số quản trị mua hàng (PMI) chính thức tháng 12, dữ liệu quan trọng nhất của châu Á trong ngày; khảo sát của Reuters dự báo PMI sản xuất tiếp tục dưới ngưỡng 50 tháng thứ ba liên tiếp. Tháng 11, chỉ số sản xuất đạt 50,5 nhưng đơn hàng mới chỉ đạt 49,4 và đơn hàng xuất khẩu mới đạt 48,9, cho thấy nhu cầu chưa theo kịp sản lượng. Shanghai Composite đóng cửa ngày 30/12 tăng 0,59% lên 3.583,57 điểm, Shenzhen Component tăng 0,06% lên 10.324,18 điểm và Hang Seng tăng 1,01% lên 22.723,81 điểm; sáng nay, hợp đồng tương lai Hang Seng giảm về 22.599 điểm trước phiên đóng cửa sớm. Tỷ giá tham chiếu của Ngân hàng Nhân dân Trung Quốc ngày 30/12 là 6,6998 nhân dân tệ/USD, còn USD/CNY trên thị trường ở mức 6,6622. Đồng nhân dân tệ ổn định giúp giảm bớt áp lực lên các đồng tiền châu Á, nhưng PMI yếu hoặc phản ứng của Bắc Kinh trước đạo luật kiểm soát chip có thể ảnh hưởng tới tâm lý đầu tư trong khu vực.",
      "6) Vĩ mô khác (Mỹ, châu Âu, Địa chính trị, Hàng hóa & Tiền số): Chứng khoán Mỹ giảm phiên thứ ba liên tiếp vào ngày 30/12, với S&P 500 giảm 0,84% xuống 7.331,44 điểm, Nasdaq giảm 0,83% xuống 24.729,82 điểm, Dow Jones giảm 0,98% xuống 49.962,51 điểm và Russell 2000 giảm 1,53%; cổ phiếu công nghệ dẫn đầu đà giảm và VIX tăng 8,17% lên 16,82. Ngược lại, Euro Stoxx 50 đóng cửa tăng 0,23% lên 6.311,32 điểm. Brent tháng 2 tất toán giảm 2,62% xuống 87,03 USD/thùng và WTI tháng 2 giảm 3,26% xuống 76,36 USD/thùng do tồn kho dầu thô Mỹ tăng 4,96 triệu thùng; sáng nay WTI hồi phục lên 77,26 USD. Dầu giảm giúp hạ bớt áp lực lạm phát và chi phí nhập khẩu của Việt Nam, trong khi USD mạnh và xu hướng giảm mức chấp nhận rủi ro vẫn gây sức ép lên tài sản ở các thị trường mới nổi; nếu xung đột thực sự làm gián đoạn nguồn cung, phí bảo hiểm chiến tranh tăng có thể đẩy giá dầu đảo chiều. Vàng COMEX tất toán ngày 30/12 giảm 0,86% xuống 3.533,6 USD/ounce và bạc giảm 2,18% xuống 40,57 USD, còn sáng nay vàng ở mức 3.531,8 USD. Bitcoin tăng ngược chiều cổ phiếu, lên khoảng 50.311 USD theo CNBC và khoảng 50.294 USD trên Coinbase.",
      "7) Kịch bản 24–72 giờ: Kịch bản cơ sở (khoảng 55%) là thị trường toàn cầu dao động trong thanh khoản thấp từ phiên cuối năm qua kỳ nghỉ Tết Dương lịch, với lợi suất Mỹ 10 năm quanh 5,00–5,12%, DXY quanh 106,5–107,3 và VN-Index giằng co trong vùng 1.555–1.590 điểm ngày 31/12 trước khi mở cửa lại ngày 04/01. Kịch bản tích cực (khoảng 15%) xảy ra nếu số đơn xin trợ cấp thất nghiệp của Mỹ tăng, lợi suất 10 năm giảm xuống dưới 5,00% và DXY hạ nhiệt; khi đó dòng vốn ngoại có thể tiếp tục mua ròng tại Việt Nam và VN-Index có cơ hội kiểm định vùng 1.590–1.600 điểm. Kịch bản tiêu cực (khoảng 30%) là Mỹ nối lại tấn công Iran, gián đoạn thực sự nguồn cung dầu, hoặc lực bán cổ phiếu Mỹ lan rộng; khi đó USD và nhu cầu trú ẩn tăng sẽ gây áp lực lên tỷ giá USD/VND, thu hẹp dư địa cung ứng tiền của NHNN và có thể đưa VN-Index về vùng hỗ trợ 1.528–1.547 điểm. Dữ liệu lạm phát giảm nhanh, thị trường lao động suy yếu rõ rệt hoặc một cú sốc thanh khoản buộc Fed phải can thiệp sẽ là những yếu tố có thể làm thay đổi xu hướng hiện tại. Đây là phân tích kịch bản, không phải khuyến nghị đầu tư."
    ]
  },
  "trading": {
    "badge": "CHIẾN LƯỢC TRADING · GÓC NHÌN CẤU TRÚC",
    "title": "Thị trường Việt Nam mở phiên cuối năm với tâm lý thận trọng sau khi chứng khoán Mỹ giảm trên diện rộng",
    "body": "VN-Index đóng cửa ngày 30/12 ở mức 1.574,46 điểm, chỉ nhỉnh hơn ngưỡng 1.573 điểm, trong bối cảnh thanh khoản thấp và số mã giảm nhiều hơn số mã tăng. Lực mua ròng của khối ngoại trong các phiên gần đây và nguồn vốn NHNN cung ứng qua OMO vẫn là điểm tựa, nhưng phiên giảm mạnh của cổ phiếu Mỹ, DXY lên 106,981 và lãi suất liên ngân hàng kỳ hạn cao làm tăng rủi ro cho phiên 31/12. Nếu VN-Index giữ được trên 1.573 điểm cùng thanh khoản cải thiện, vùng cản tiếp theo là 1.590–1.600 điểm; nếu mất 1.573 điểm, chỉ số có thể kiểm định vùng 1.555 điểm, và việc đóng cửa dưới mốc này làm tăng khả năng quay về 1.528–1.547 điểm. Do cả Mỹ và Việt Nam nghỉ giao dịch từ 01/01 đến 03/01, việc hạn chế ký quỹ và duy trì tỷ trọng tiền mặt hợp lý giúp giảm rủi ro giá biến động đột ngột khi thị trường mở cửa lại ngày 04/01. Đây là nhận định về cấu trúc thị trường, không phải khuyến nghị đầu tư."
  },
  "sources": "Nguồn dữ liệu: CNBC và Yahoo Finance (giá đóng cửa 30/12/2026 và diễn biến đến 07:22 ngày 31/12 giờ VN); Coinbase (Bitcoin); Fed (biên bản FOMC); Frenzy Capital và CNBC (xác suất lãi suất Fed); Bộ Tài chính Mỹ; investingLive, Reuters và EIA (dầu, ngoại hối, lịch kinh tế); Stockbiz, Nhịp sống kinh doanh và Dân trí (VN-Index, khối ngoại ngày 30/12); NHNN qua AriStock và tygiachoden.com (OMO, số dư cầm cố, lãi suất liên ngân hàng); NHNN và Vietcombank (tỷ giá); gia.ai.vn (vàng SJC); KIS Việt Nam và Thời báo Ngân hàng (lịch nghỉ lễ); UKMTO, hormuz.now, straits.live, Axios và Khaleej Times (địa chính trị). Không phải khuyến nghị đầu tư.",
  "bottomLine": [
    "Việt Nam: VN-Index đóng cửa ngày 30/12 tăng 0,18% lên 1.574,46 điểm, với khối ngoại mua ròng hơn 232 tỷ đồng trên HOSE; hôm nay 31/12 là phiên giao dịch cuối cùng của năm 2026.",
    "Tiền tệ trong nước: NHNN bơm mới 20.672,20 tỷ đồng qua OMO ngày 30/12 với lãi suất 4,5%; lãi suất liên ngân hàng ngày 29/12 vẫn phân hóa mạnh giữa kỳ hạn qua đêm (0,49%) và 1 tuần (11,07%).",
    "Lãi suất và tiền tệ quốc tế: biên bản FOMC cho thấy Fed có thể tiếp tục tăng lãi suất; lợi suất trái phiếu Mỹ 10 năm chốt phiên 30/12 ở mức 5,056%, DXY tăng lên 106,981 và xác suất tăng lãi suất tháng 1/2027 duy trì ở mức 84%.",
    "Cổ phiếu và hàng hóa: S&P 500 giảm 0,84% trong phiên giảm thứ ba liên tiếp; Brent tất toán ở 87,03 USD và WTI ở 76,36 USD, còn vàng ở mức 3.533,6 USD và Bitcoin sáng nay khoảng 50.311 USD.",
    "Địa chính trị: ông Trump được cho là đang cân nhắc nối lại các đợt tấn công lớn vào Iran trong vài ngày tới, trong khi các vụ tấn công tàu biển tại Hormuz, Fujairah và Jazan tiếp tục gây rủi ro cho vận tải năng lượng."
  ],
  "catalysts": [
    {
      "when": "Thứ Năm 31/12",
      "what": "Hôm nay HOSE giao dịch phiên cuối cùng của năm 2026 và hệ thống ngân hàng Việt Nam vẫn làm việc; NHNN công bố tỷ giá trung tâm và kết quả OMO trong ngày. Trung Quốc công bố PMI chính thức tháng 12, còn Hong Kong và Australia đóng cửa sớm; Nhật Bản và Hàn Quốc nghỉ giao dịch."
    },
    {
      "when": "Tối thứ Năm 31/12",
      "what": "Lúc 20:30 giờ VN, Mỹ công bố số đơn xin trợ cấp thất nghiệp (dự báo 185 nghìn); lúc 21:30 giờ VN, chứng khoán Mỹ mở cửa theo giờ bình thường, đến 04:00 sáng 01/01 giờ VN. Thị trường trái phiếu Mỹ đóng cửa sớm lúc 14:00 giờ ET, tức 02:00 sáng 01/01 giờ VN; trong ngày, Mỹ thanh toán các đợt trái phiếu vừa đấu giá."
    },
    {
      "when": "Thứ Sáu 01/01 – Chủ nhật 03/01/2027",
      "what": "Việt Nam và Mỹ nghỉ Tết Dương lịch, nối thành kỳ nghỉ ba ngày; ngày 01/01 cần theo dõi đạo luật hạn chế xuất khẩu chip của Mỹ, thuế quan với Canada, phản ứng của Trung Quốc và quyết định của ông Trump về Iran trong lúc thị trường đóng cửa."
    },
    {
      "when": "Thứ Hai 04/01 – thứ Ba 05/01/2027",
      "what": "Thị trường Việt Nam và Mỹ giao dịch trở lại từ ngày 04/01; cùng ngày đến hạn khoản OMO 5 ngày ngày 30/12 và gói hoán đổi ngoại tệ 7 ngày của NHNN, đồng thời Trung Quốc công bố PMI sản xuất khu vực tư nhân RatingDog. Mỹ công bố báo cáo JOLTS tháng 11 lúc 22:00 giờ VN ngày 05/01."
    },
    {
      "when": "26–27/01/2027",
      "what": "Kỳ họp FOMC đầu năm 2027; thị trường đang định giá 84% khả năng Fed tăng thêm 25 điểm cơ bản lên 4,25–4,50%."
    }
  ],
  "footer": {
    "left": "Macro Eco · Bản tin vĩ mô sáng · 31/12/2026",
    "source": "Fed · U.S. Treasury · ECB · BOJ · PBOC · NHNN · HOSE · Vietcombank/SJC · UKMTO — Không phải khuyến nghị đầu tư."
  }
};
