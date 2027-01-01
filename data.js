window.MACRO_DATA = {
  "meta": {
    "title": "Macro Markets Dashboard",
    "subtitle": "Theo dõi hàng ngày · Lãi suất · Tỷ giá · Tài sản rủi ro · Châu Á",
    "dateLabel": "T6 sáng · 01/01/2027",
    "asOf": "Bản sáng · khung 19:40 thứ Năm 31/12/2026 – 07:20 thứ Sáu 01/01/2027 (giờ VN)",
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
          "day": "88% (05:00 01/01)",
          "dayClass": "down",
          "week": "88% (19:26 31/12)",
          "weekClass": "down"
        },
        {
          "name": "GDP Q3/2026 final (23/12 · Q2)",
          "day": "+4.3% QoQ ann.",
          "dayClass": "down",
          "week": "+2.2% (Q2/2026)",
          "weekClass": "flat"
        },
        {
          "name": "Đơn trợ cấp thất nghiệp (31/12 · TB 4T 186,25k)",
          "day": "188k (dự báo 190k)",
          "dayClass": "down",
          "week": "182k (sửa từ 181k)",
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
      "news": "Fed không công bố quyết định chính sách mới qua đêm và vẫn để lãi suất điều hành trong biên độ 4,00–4,25% sau đợt tăng 25 điểm cơ bản ngày 09/12. Hợp đồng tương lai lãi suất Fed được Frenzy Capital tổng hợp lúc 05:00 ngày 01/01 cho thấy 88% khả năng tăng thêm 25 điểm cơ bản tại cuộc họp 26–27/01/2027 và 12% khả năng giữ nguyên, không đổi so với tối 31/12; bài viết của CNBC trong phiên dẫn CME FedWatch ở mức 87%. Số đơn xin trợ cấp thất nghiệp lần đầu công bố tối 31/12 tăng lên 188 nghìn, thấp hơn dự báo 190 nghìn, cho thấy thị trường lao động chưa tạo áp lực buộc Fed dừng thắt chặt."
    },
    {
      "title": "US Bond Yields",
      "cols": [
        "Chỉ số",
        "Δ ngày (chốt 31/12)",
        "Δ tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "2Y UST (4.983%)",
          "day": "+14.4bp",
          "dayClass": "down",
          "week": "+16.8bp",
          "weekClass": "down"
        },
        {
          "name": "10Y UST (5.200%)",
          "day": "+14.4bp",
          "dayClass": "down",
          "week": "+22.1bp",
          "weekClass": "down"
        },
        {
          "name": "30Y UST (5.581%)",
          "day": "+10.9bp",
          "dayClass": "down",
          "week": "+20.9bp",
          "weekClass": "down"
        },
        {
          "name": "2s10s (+21.7bp)",
          "day": "0.0bp",
          "dayClass": "flat",
          "week": "+5.3bp",
          "weekClass": "up"
        }
      ],
      "news": "Thị trường trái phiếu Mỹ đóng cửa sớm lúc 14:00 giờ New York ngày 31/12 (02:00 giờ VN ngày 01/01) theo khuyến nghị của SIFMA; các mức ghi nhận cuối của CNBC lúc 02:30 giờ VN là 4,983% cho kỳ hạn 2 năm, 5,200% cho kỳ hạn 10 năm và 5,581% cho kỳ hạn 30 năm. So với đóng cửa ngày 30/12, ba kỳ hạn tăng lần lượt 14,4, 14,4 và 10,9 điểm cơ bản, khi giá dầu và thuế quan làm tăng lo ngại lạm phát. Đợt bán tháo trái phiếu diễn ra trong thanh khoản cuối năm mỏng, và thị trường nghỉ ngày 01/01."
    },
    {
      "title": "DXY",
      "cols": [
        "Chỉ số",
        "% ngày (chốt 31/12)",
        "% tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "DXY (107.440)",
          "day": "+0.41%",
          "dayClass": "down",
          "week": "+1.08%",
          "weekClass": "down"
        }
      ],
      "news": "DXY khép lại ngày 31/12 ở 107,44, tăng 0,41% so với mức 107,00 ngày 30/12 và tăng từ 107,07 lúc 19:33 tối qua; CNBC đã đặt lại tham chiếu ngày sang chu kỳ mới nên mức so sánh được lấy từ giá đóng cửa 30/12. Đồng USD được hỗ trợ bởi lợi suất Mỹ tăng, nhu cầu trú ẩn và kỳ vọng Fed tiếp tục tăng lãi suất."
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
      "news": "Không có số liệu lạm phát mới của Mỹ trong khung tin. CPI tháng 11 giảm 0,1% so với tháng trước và tăng 3,7% so với cùng kỳ; PCE lõi tháng 11 tăng 0,2% so với tháng trước và 3,4% so với cùng kỳ. Đợt tăng mạnh của dầu và đồng trong phiên cuối năm, cùng thuế 15% với đồng tinh luyện nhập khẩu có hiệu lực từ hôm nay và thuế ô tô Canada tăng lên 35%, làm tăng rủi ro lạm phát trong những tháng đầu năm 2027."
    },
    {
      "title": "Equities & Risk",
      "cols": [
        "Chỉ số",
        "% ngày (chốt 31/12)",
        "% tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "S&P 500 (7,265.61)",
          "day": "−0.90%",
          "dayClass": "down",
          "week": "−0.49%",
          "weekClass": "down"
        },
        {
          "name": "Nasdaq (24,493.17)",
          "day": "−0.96%",
          "dayClass": "down",
          "week": "−1.59%",
          "weekClass": "down"
        },
        {
          "name": "Dow (49,520.78)",
          "day": "−0.88%",
          "dayClass": "down",
          "week": "−0.11%",
          "weekClass": "down"
        },
        {
          "name": "Russell 2000 (2,621.44)",
          "day": "−0.90%",
          "dayClass": "down",
          "week": "−2.44%",
          "weekClass": "down"
        },
        {
          "name": "SOX (9,339.92)",
          "day": "−1.60%",
          "dayClass": "down",
          "week": "−8.39%",
          "weekClass": "down"
        },
        {
          "name": "VIX (17.69 · 31/12)",
          "day": "+5.17%",
          "dayClass": "down",
          "week": "+1.72%",
          "weekClass": "down"
        },
        {
          "name": "BTC ($49,392 · 07:21 CNBC)",
          "day": "+2.31%",
          "dayClass": "up",
          "week": "+8.39%",
          "weekClass": "up"
        }
      ],
      "news": "Chứng khoán Mỹ giao dịch đủ phiên 31/12 và đóng cửa lúc 04:00 giờ VN ngày 01/01 với phiên giảm thứ tư liên tiếp: S&P 500 ở 7.265,61 điểm, Nasdaq ở 24.493,17 điểm và Dow ở 49.520,78 điểm, còn VIX tăng lên 17,69. Theo CNBC, tính cả năm 2026, S&P 500 vẫn tăng 6,1%, Nasdaq tăng 5,4% và Dow tăng 3%. Bitcoin tiếp tục giao dịch trong ngày nghỉ lễ và ở mức 49.392 USD lúc 07:21 giờ VN, giảm 2,98% so với tối 31/12, dù vẫn cao hơn mức tham chiếu ngày của CNBC."
    },
    {
      "title": "Oil & Commodities",
      "cols": [
        "Tài sản",
        "% vs chốt 30/12 (cuối 31/12–đầu 01/01)",
        "% tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "WTI HĐ T2 ($80.64)",
          "day": "+5.61%",
          "dayClass": "up",
          "week": "−0.75%",
          "weekClass": "down"
        },
        {
          "name": "Brent HĐ T3 ($90.15)",
          "day": "+6.91%",
          "dayClass": "up",
          "week": "đổi HĐ",
          "weekClass": "flat"
        },
        {
          "name": "Vàng COMEX ($3,588.90)",
          "day": "+1.56%",
          "dayClass": "up",
          "week": "−2.42%",
          "weekClass": "down"
        },
        {
          "name": "Bạc COMEX ($42.54)",
          "day": "+4.86%",
          "dayClass": "up",
          "week": "−2.72%",
          "weekClass": "down"
        },
        {
          "name": "Đồng COMEX ($6.03)",
          "day": "+9.97%",
          "dayClass": "up",
          "week": "—",
          "weekClass": "flat"
        }
      ],
      "news": "Theo bài viết của CNBC, Brent kỳ hạn gần nhất kết thúc phiên 31/12 ở 90,33 USD/thùng (+7%), còn WTI tất toán ở 80,87 USD/thùng (+5,9%); cả năm 2026, Brent tăng 48% và WTI tăng gần 41%. Các mức niêm yết muộn hơn trên bảng giá CNBC, ghi nhận lúc 06:38–06:55 giờ VN ngày 01/01, là WTI tháng 2 ở 80,64 USD và Brent tháng 3 ở 90,15 USD/thùng. Đồng COMEX tăng 9,97% lên 6,026 USD trước khi thuế nhập khẩu có hiệu lực, trong khi nhu cầu trú ẩn giúp vàng tăng lên 3.588,9 USD/ounce bất chấp USD và lợi suất cùng đi lên."
    },
    {
      "title": "Asia / Việt Nam / EM",
      "cols": [
        "Chỉ số",
        "Ngày 31/12 / mới nhất",
        "Tuần / số dư"
      ],
      "rows": [
        {
          "name": "VN-Index (1.579,95)",
          "day": "+0.35%",
          "dayClass": "up",
          "week": "−3.87%",
          "weekClass": "down"
        },
        {
          "name": "USD/VND VCB (26.010)",
          "day": "0đ vs tối 31/12",
          "dayClass": "flat",
          "week": "−50đ vs 18/12",
          "weekClass": "up"
        },
        {
          "name": "OMO 31/12 · ròng theo AriStock (4,5%)",
          "day": "+28.132 tỷ ròng",
          "dayClass": "up",
          "week": "Dư cầm cố 28/12: 195.369 tỷ",
          "weekClass": "flat"
        },
        {
          "name": "LNH qua đêm (30/12)",
          "day": "0.33% (−0,16 đpt)",
          "dayClass": "down",
          "week": "−1,31 đpt vs 18/12",
          "weekClass": "down"
        }
      ],
      "news": "Hôm nay 01/01/2027, HOSE, HNX, ngân hàng Việt Nam và thị trường liên ngân hàng nghỉ Tết Dương lịch, và NHNN không thực hiện OMO; thị trường dự kiến giao dịch trở lại vào thứ Hai 04/01. VN-Index giữ mức đóng cửa cuối năm 31/12 ở 1.579,95 điểm (+0,35%), với khối ngoại mua ròng khoảng 316 tỷ đồng trên HOSE. Theo AriStock, ngày 31/12 NHNN bơm gộp 34.545,02 tỷ đồng ở lãi suất 4,5%, đáo hạn 6.412,77 tỷ đồng, tương ứng bơm ròng 28.132,25 tỷ đồng; số dư cầm cố mới nhất vẫn là 195.369 tỷ đồng ngày 28/12. Lãi suất liên ngân hàng mới công bố cho ngày 30/12 là qua đêm 0,33%, 1 tuần 11,32%, 2 tuần 11,96% và 1 tháng 9,73%; tỷ giá trung tâm giữ mức 25.706 đồng/USD của ngày 31/12."
    },
    {
      "title": "Asia Markets",
      "cols": [
        "Chỉ số",
        "% ngày (phiên cuối 2026)",
        "% tuần (vs 18/12)"
      ],
      "rows": [
        {
          "name": "Nikkei 225 (61,060.46 · chốt 30/12)",
          "day": "+0.50%",
          "dayClass": "up",
          "week": "+0.96%",
          "weekClass": "up"
        },
        {
          "name": "KOSPI (5,177.80 · chốt 30/12)",
          "day": "−1.16%",
          "dayClass": "down",
          "week": "+0.53%",
          "weekClass": "up"
        },
        {
          "name": "Shanghai (3,610.97)",
          "day": "+0.76%",
          "dayClass": "up",
          "week": "−0.25%",
          "weekClass": "down"
        },
        {
          "name": "Shenzhen (10,497.77)",
          "day": "+1.68%",
          "dayClass": "up",
          "week": "−2.10%",
          "weekClass": "down"
        },
        {
          "name": "Hang Seng (22,773.48)",
          "day": "+0.22%",
          "dayClass": "up",
          "week": "+3.48%",
          "weekClass": "up"
        },
        {
          "name": "Taiex (38,835.27)",
          "day": "−0.62%",
          "dayClass": "down",
          "week": "+1.02%",
          "weekClass": "up"
        }
      ],
      "news": "Châu Á nghỉ giao dịch ngày 01/01 nên bảng giữ giá đóng cửa của phiên cuối cùng năm 2026. Nikkei và KOSPI là giá ngày 30/12 vì Nhật Bản và Hàn Quốc đã nghỉ từ 31/12, còn Shanghai, Shenzhen, Hang Seng và Taiex là giá ngày 31/12. Khi mở cửa trở lại, các thị trường này sẽ phải phản ánh cùng lúc đợt giảm của chứng khoán Mỹ và cú tăng của dầu cùng lợi suất."
    },
    {
      "title": "FX — Majors",
      "cols": [
        "Cặp",
        "Mức cuối 31/12 (giờ Mỹ)",
        "% vs 19:33 31/12"
      ],
      "rows": [
        {
          "name": "EUR/USD (tuần −1.16%)",
          "day": "1.0540",
          "dayClass": "val",
          "week": "−0.41%",
          "weekClass": "down"
        },
        {
          "name": "GBP/USD (tuần −0.76%)",
          "day": "1.2675",
          "dayClass": "val",
          "week": "−0.27%",
          "weekClass": "down"
        },
        {
          "name": "AUD/USD (tuần −0.22%)",
          "day": "0.6475",
          "dayClass": "val",
          "week": "−0.17%",
          "weekClass": "down"
        },
        {
          "name": "USD/JPY (tuần +0.91%)",
          "day": "162.97",
          "dayClass": "val",
          "week": "+0.26%",
          "weekClass": "up"
        }
      ],
      "news": "Trong phiên Mỹ ngày 31/12, đồng euro và đồng yên tiếp tục suy yếu so với USD; EUR/USD về 1,0540 và USD/JPY lên 162,97. Việc đồng yên tiến sát mốc 163 yên/USD trong giai đoạn Tokyo nghỉ lễ làm tăng sự nhạy cảm với rủi ro can thiệp của Nhật Bản."
    }
  ],
  "geoNews": {
    "title": "Địa chính trị · Tin quan trọng (24h)",
    "items": [
      {
        "tag": "Mỹ – Iran",
        "when": "01/01 · Al Jazeera, CNBC",
        "headline": "Iran cảnh báo đáp trả ngay lập tức và không giới hạn nếu Mỹ nối lại tấn công",
        "summary": "Al Jazeera cập nhật sáng 01/01 rằng Tehran sẽ đáp trả ngay lập tức và không giới hạn trước bất kỳ hành động xâm lược nào, đồng thời bác bỏ khả năng một cuộc chiến trở lại chỉ diễn ra ở quy mô hạn chế. Theo New York Times, ông Trump đang nghiêm túc cân nhắc quay lại các đợt tấn công lớn sau cuộc họp với đội ngũ an ninh quốc gia tại Mar-a-Lago, nhưng chưa đưa ra quyết định cuối cùng về thời điểm hay quy mô. Sự bất định này có thể tiếp tục giữ phần bù rủi ro trong giá dầu qua kỳ nghỉ lễ.",
        "url": "https://www.aljazeera.com/news/liveblog/2027/1/1/iran-war-live-tehran-warns-of-immediate-response-as-trump-mulls-strikes"
      },
      {
        "tag": "Eo biển Hormuz",
        "when": "31/12–01/01 · Anadolu, straits.live, hormuz.now",
        "headline": "Vệ binh Cách mạng Iran tuyên bố bốn tàu dầu bốc cháy, eo biển Hormuz vẫn bị hạn chế nghiêm trọng",
        "summary": "Tối 31/12, Vệ binh Cách mạng Iran tuyên bố bốn tàu dầu bốc cháy tại eo biển Hormuz, bổ sung vào các tuyên bố trước đó của Hải quân Iran về bảy tàu trúng thủy lôi; các tuyên bố này chưa được cơ quan hàng hải độc lập xác nhận. Bản tin sáng 01/01 của straits.live cũng dẫn UK Defence Journal cho biết Bộ Chỉ huy Trung tâm Mỹ nói một tàu dầu đã bị vô hiệu hóa ở Vịnh Oman, thông tin vẫn chưa được kiểm chứng độc lập. Đến 07:20 giờ VN, hormuz.now ước lưu lượng tàu thương mại hiển thị trên AIS chỉ khoảng 9% mức bình thường, với 6 tàu qua lại trong 24 giờ; các số liệu AIS thấp hơn thực tế vì một số tàu tắt tín hiệu.",
        "url": "https://straits.live/briefs/2027-01-01"
      },
      {
        "tag": "Houthi – Ả Rập Xê Út",
        "when": "01/01 00:45 · CNBC",
        "headline": "Ả Rập Xê Út cho biết Houthi thả thủy lôi trôi ở phía nam Biển Đỏ, liên quân đã gỡ 26 quả",
        "summary": "Người phát ngôn liên quân do Ả Rập Xê Út dẫn đầu, Thiếu tướng Turki al-Maliki, tuyên bố Houthi đã bắt đầu thả thủy lôi trôi tại điểm nghẽn dầu mỏ phía nam Biển Đỏ và liên quân đã phát hiện, tháo gỡ 26 quả thủy lôi. Biển Đỏ là tuyến xuất khẩu thay thế quan trọng của Ả Rập Xê Út kể từ khi Hormuz bị gián đoạn, nên động thái này làm tăng rủi ro vận tải và bảo hiểm cho cả hai lối ra của dầu Trung Đông. Một nhà phân tích của Ambrey nhận định Houthi nhiều khả năng chưa rải thủy lôi trên các tuyến hàng hải chính, nhưng cảnh báo này vẫn đủ để giữ tâm lý thị trường thận trọng.",
        "url": "https://www.cnbc.com/2026/12/31/houthi-mine-red-sea-saudi-arabia-iran-war.html"
      },
      {
        "tag": "Dầu mỏ",
        "when": "01/01 · CNBC",
        "headline": "Brent vượt 90 USD và tăng 48% trong năm 2026, mức tăng mạnh cuối năm do lo ngại Iran",
        "summary": "CNBC ghi nhận Brent kết thúc phiên 31/12 ở 90,33 USD/thùng, tăng 7%, còn WTI tất toán ở 80,87 USD/thùng, tăng 5,9%. Kênh truyền dẫn sang thị trường đi qua ba hướng: dầu đắt hơn làm tăng chi phí đầu vào và kỳ vọng lạm phát, khiến lợi suất và đồng USD tăng; cùng lúc, nhu cầu tránh rủi ro gây áp lực lên cổ phiếu và các đồng tiền mới nổi, trong khi vàng được hỗ trợ bởi nhu cầu trú ẩn.",
        "url": "https://www.cnbc.com/2026/12/31/oil-price-trump-iran-war-2026.html"
      },
      {
        "tag": "Trung Quốc – Đài Loan",
        "when": "01/01 · Al Jazeera, CNBC",
        "headline": "Ông Tập Cận Bình kêu gọi Đài Loan ủng hộ thống nhất trong thông điệp năm mới",
        "summary": "Trong thông điệp năm mới, Chủ tịch Trung Quốc Tập Cận Bình kêu gọi người dân Đài Loan ủng hộ việc thống nhất, vài ngày sau khi ông Trump gợi ý Đài Loan là một phần của Trung Quốc khiến Đài Bắc lo ngại về chính sách của Mỹ. Trước đó, Lầu Năm Góc cho biết Trung Quốc đã diễn tập cách ngăn lực lượng Mỹ can thiệp vào một cuộc xung đột quanh Đài Loan. Rủi ro này có ý nghĩa với chuỗi cung ứng bán dẫn và nhóm cổ phiếu công nghệ, vốn đã giảm mạnh hơn thị trường chung trong phiên cuối năm.",
        "url": "https://www.aljazeera.com/news/2026/12/31/chinas-xi-urges-taiwanese-to-support-reunification-in-new-year-address"
      }
    ]
  },
  "aiNews": {
    "title": "Tin AI · 24h",
    "window": "24h gần nhất",
    "items": [
      {
        "tag": "Chip AI · Nvidia",
        "when": "01/01",
        "headline": "Nvidia giảm trong phiên cuối năm 2026 giữa lo ngại về tuân thủ quy định xuất khẩu chip",
        "summary": "Cổ phiếu Nvidia giảm 1,33% xuống 134,85 USD trong phiên 31/12, khi nhà đầu tư cân nhắc hoạt động giám sát việc tuân thủ các quy định về xuất khẩu chip bán dẫn (Motley Fool, 05:19 ICT 01/01/2027: https://www.fool.com/coverage/stock-market-today/2026/12/31/stock-market-today-dec-31-nvidia-ends-2026-down-amid-ai-chip-probe-fallout/). Tác động: Motley Fool cho biết biên bản họp Fed tháng 12 nêu rủi ro chi tiêu cho AI giảm, gây thêm áp lực lên cổ phiếu chip, trong khi S&P 500 giảm 0,90% trong cùng phiên.",
        "url": "https://www.fool.com/coverage/stock-market-today/2026/12/31/stock-market-today-dec-31-nvidia-ends-2026-down-amid-ai-chip-probe-fallout/"
      },
      {
        "tag": "Hạ tầng AI · Điện năng",
        "when": "31/12",
        "headline": "Xcel Energy ký hợp đồng cấp điện 20 năm khoảng 4,4 GW cho trung tâm dữ liệu của một tập đoàn đám mây lớn",
        "summary": "Theo hồ sơ nộp lên SEC, Xcel Energy cần khoảng 4.400 MW nguồn điện mới, gồm 3.000 MW do công ty sở hữu và 1.400 MW mua qua các hợp đồng mua bán điện. Xcel cũng cần thêm khoảng 8 tỷ USD vốn đầu tư, với chi phí do khách hàng chịu, và dự kiến xin cơ quan quản lý phê duyệt (DatacenterDynamics, 31/12/2026: https://www.datacenterdynamics.com/en/news/xcel-energy-enters-into-20-year-44gw-hyperscale-data-center-energy-deal/). Tác động: Nhu cầu điện cho AI đang thúc đẩy ngành điện thực hiện các khoản đầu tư lớn. Nguồn không nêu phản ứng giá.",
        "url": "https://www.datacenterdynamics.com/en/news/xcel-energy-enters-into-20-year-44gw-hyperscale-data-center-energy-deal/"
      },
      {
        "tag": "Mô hình AI · Grok",
        "when": "31/12",
        "headline": "SpaceX Super Intelligence ra mắt bản beta Grok 5",
        "summary": "Grok 5 ra mắt bản beta ngày 31/12, hướng tới lập trình, kỹ thuật và công việc tri thức. Theo bảng đánh giá của công ty, mô hình đạt 60 điểm trên Artificial Analysis Intelligence Index, so với 34 điểm của Grok 4.7. Giá API là 2 USD cho mỗi triệu token đầu vào và 6 USD cho mỗi triệu token đầu ra, được giảm 50% trong thời gian beta (SpaceX Super Intelligence, 31/12/2026: https://spacexsi.com/news/grok-5; GrokShelf, 19:44 ICT 31/12/2026: https://grokshelf.com/news/grok-5-beta). Tác động: Nguồn không nêu phản ứng giá.",
        "url": "https://spacexsi.com/news/grok-5"
      },
      {
        "tag": "AI · An ninh mạng",
        "when": "31/12",
        "headline": "Virginia ban bố tình trạng khẩn cấp vì các mối đe dọa an ninh mạng leo thang",
        "summary": "Thống đốc Abigail Spanberger đã ký lệnh kích hoạt đội ứng phó khẩn cấp của bang, cho phép mua sắm khẩn cấp, huy động Vệ binh Quốc gia hỗ trợ an ninh mạng và cấp kinh phí ứng phó. Axios đặt lệnh này trong bối cảnh làn sóng tấn công mạng sử dụng AI (Văn phòng Thống đốc Virginia, 31/12/2026: https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131771-en.html; Axios, 31/12/2026: https://www.axios.com/2026/12/31/ai-hacking-cyber-emergency-states-virginia). Tác động: Nguồn không nêu phản ứng giá.",
        "url": "https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131771-en.html"
      },
      {
        "tag": "AI · Bảo mật",
        "when": "01/01",
        "headline": "Các cơ quan Mỹ nêu tên những thuật toán mã hóa có điểm yếu do AI phát hiện",
        "summary": "Trong một tuyên bố chung, ODNI, ONCD, NSA, CISA và NIST kêu gọi đẩy nhanh việc chuyển sang mật mã hậu lượng tử, sau khi AI phát hiện điểm yếu trong một số họ thuật toán khóa công khai. Tom's Hardware cho biết Chrome và Firefox chuẩn bị ngừng sử dụng chứng chỉ P-256 trước tháng 3/2027. Chính phủ Mỹ cho biết mối đe dọa này chưa mang tính \"tức thời và lan rộng\" (Tom's Hardware, 02:52 ICT 01/01/2027: https://www.tomshardware.com/tech-industry/cyber-security/nsa-cisa-and-nist-confirm-ai-discovered-weaknesses-in-public-key-cryptography-us-government-urges-immediate-mitigation-as-chrome-and-firefox-prepare-to-drop-p-256-certificates-by-march-2027). Tác động: Nguồn không nêu phản ứng giá.",
        "url": "https://www.tomshardware.com/tech-industry/cyber-security/nsa-cisa-and-nist-confirm-ai-discovered-weaknesses-in-public-key-cryptography-us-government-urges-immediate-mitigation-as-chrome-and-firefox-prepare-to-drop-p-256-certificates-by-march-2027"
      }
    ]
  },
  "comment": {
    "badge": "Nhận định vĩ mô · Sáng thứ Sáu 01/01/2027",
    "title": "Bước sang năm 2027 với chứng khoán Mỹ giảm, lợi suất 10 năm ở 5,20% và Brent trên 90 USD",
    "paragraphs": [
      "1) Fed & Dòng tiền USD: Trong khung tin từ 19:40 thứ Năm 31/12/2026 đến 07:20 thứ Sáu 01/01/2027 (giờ Việt Nam), phiên giao dịch cuối năm của Mỹ khép lại với điều kiện tài chính thắt chặt hơn, dù Fed không có quyết định chính sách mới. Hôm nay là ngày Tết Dương lịch nên HOSE và HNX, ngân hàng Việt Nam, thị trường liên ngân hàng và các thị trường Mỹ đều nghỉ; Việt Nam không có phiên OMO hôm nay, vì vậy các chỉ số giữ giá của phiên gần nhất kèm ngày tương ứng, chỉ có tiền số tiếp tục giao dịch. Theo dõi dòng tiền, lạm phát Mỹ tháng 11 vẫn cao với CPI tăng 3,7% và PCE lõi tăng 3,4% so với cùng kỳ; số đơn xin trợ cấp thất nghiệp công bố tối 31/12 chỉ nhích lên 188 nghìn, thấp hơn dự báo 190 nghìn (CNBC, InvestingLive). Hai dữ kiện này khiến ưu tiên của Fed vẫn là kiềm chế lạm phát, và lúc 05:00 sáng nay thị trường định giá 88% khả năng tăng 25 điểm cơ bản trong tháng 1, không đổi so với tối qua (Frenzy Capital). Lợi suất 2 năm và 10 năm cùng tăng 14,4 điểm cơ bản lên 4,983% và 5,200% sau khi thị trường trái phiếu đóng cửa sớm lúc 02:00 giờ VN, trong khi DXY lên 107,44 (CNBC); khoảng cách giữa lợi suất danh nghĩa và lạm phát cho thấy lãi suất thực còn dương ở mức cao. Về thanh khoản, Reuters đưa tin ngày 31/12 Fed cung cấp 20,5 tỷ USD qua cơ chế repo thường trực để đáp ứng nhu cầu vốn giao thừa; đây là hoạt động hỗ trợ thị trường tiền tệ ngắn hạn, không phải nới lỏng chính sách hay cứu trợ thị trường cổ phiếu, và Fed vẫn duy trì cơ chế dự trữ dồi dào. Chi phí vốn cao hơn làm ngân hàng thận trọng hơn khi cho vay và gây sức ép lên các vị thế dùng đòn bẩy, thể hiện ở việc nhóm bán dẫn và cổ phiếu vốn hóa nhỏ giảm liên tiếp. Sang Việt Nam, chuỗi truyền dẫn là lợi suất USD cao, đồng USD mạnh, dòng vốn vào thị trường mới nổi kém thuận lợi hơn, áp lực lên USD/VND tăng và NHNN có ít dư địa hạ lãi suất hơn, từ đó ảnh hưởng đến tín dụng, ngân hàng và cổ phiếu. Trạng thái này chỉ có thể đảo chiều nếu giá dầu giảm mạnh nhờ hạ nhiệt ở Trung Đông hoặc số liệu việc làm Mỹ suy yếu rõ rệt.",
      "2) Chính quyền Trump & Bộ Tài chính Mỹ: Thông tin mới nhất về thương mại là ông Trump ký tuyên bố ngày 31/12 nâng thuế đối với ô tô du lịch nhập khẩu từ Canada từ 25% lên 35%, thấp hơn mức 50% mà ông từng dọa áp dụng; thời điểm có hiệu lực chính xác chưa rõ, và Nhà Trắng cho biết thuế mới bắt đầu không muộn hơn một tuần sau khi Bộ Thương mại đăng thông báo trên Công báo Liên bang. Thủ tướng Canada Mark Carney gọi động thái này là hoàn toàn vô lý và vi phạm hiệp định thương mại Bắc Mỹ. Cùng với thuế 15% đối với đồng tinh luyện nhập khẩu có hiệu lực từ hôm nay 01/01, hàng loạt biện pháp thuế quan làm tăng chi phí sản xuất và củng cố kỳ vọng Fed tiếp tục thắt chặt. Về Iran, Nhà Trắng chưa công bố quyết định mới, trong khi ông Trump bổ nhiệm người đứng đầu Cơ quan Bảo vệ Môi trường Lee Zeldin làm quyền đại sứ tại Liên Hợp Quốc. Trang thông cáo của Bộ Tài chính Mỹ không có thông báo mới so với tối qua; trong bối cảnh lợi suất 30 năm tăng lên 5,581%, chi phí vay của Chính phủ Mỹ tiếp tục là điểm cần theo dõi khi Quốc hội mới nhóm họp tuần tới.",
      "3) Việt Nam (OMO, LNH, Tỷ giá & VN-Index): Hôm nay HOSE và HNX nghỉ Tết Dương lịch, các ngân hàng và thị trường liên ngân hàng cũng nghỉ nên không có giao dịch liên ngân hàng hay OMO mới. VN-Index giữ mức đóng cửa ngày 31/12 ở 1.579,95 điểm, tăng 5,49 điểm (+0,35%), với giá trị giao dịch HOSE khoảng 11.600,7 tỷ đồng và khối ngoại mua ròng khoảng 316 tỷ đồng; cả năm 2026, chỉ số giảm 11,46%. Phiên OMO gần nhất ngày 31/12, NHNN bơm gộp 34.545,02 tỷ đồng với lãi suất 4,5%/năm, gồm 23.171,80 tỷ đồng kỳ hạn 5 ngày, 8.431,04 tỷ đồng kỳ hạn 14 ngày, 2.725,78 tỷ đồng kỳ hạn 28 ngày và 216,40 tỷ đồng kỳ hạn 91 ngày. AriStock ghi nhận lượng đáo hạn cùng ngày là 6.412,77 tỷ đồng, không phát hành thêm tín phiếu, tương ứng bơm ròng 28.132,25 tỷ đồng; đây là số liệu của đơn vị tổng hợp, còn số dư cầm cố mới nhất được ghi nhận vẫn là 195.369 tỷ đồng ngày 28/12. Lãi suất liên ngân hàng vừa cập nhật cho ngày 30/12 cho thấy qua đêm giảm tiếp xuống 0,33%, nhưng kỳ hạn 1 tuần tăng lên 11,32%, 2 tuần tăng mạnh lên 11,96% từ 9,34% và 1 tháng ở 9,73%, nghĩa là việc NHNN hỗ trợ vốn ngắn hạn chưa xóa được tình trạng khan hiếm ở các kỳ hạn vượt qua thời điểm cuối năm. Tỷ giá trung tâm giữ mức 25.706 đồng/USD công bố ngày 31/12; lúc 07:12 sáng nay, Vietcombank niêm yết USD ở 25.790 đồng mua tiền mặt, 25.820 đồng mua chuyển khoản và 26.200 đồng bán ra, không đổi so với tối qua. Vàng miếng SJC cũng giữ nguyên 129,1–133,1 triệu đồng/lượng theo lần niêm yết sáng 31/12, cao hơn giá thế giới quy đổi khoảng 20,1 triệu đồng. Khi thị trường mở cửa ngày 04/01, mức tăng qua đêm của lợi suất Mỹ và DXY có thể gây áp lực lên tỷ giá, trong khi các khoản OMO kỳ hạn 5 ngày đáo hạn sẽ kiểm tra xem lãi suất liên ngân hàng có kỳ hạn có hạ nhiệt sau khi qua năm mới hay không.",
      "4) Nhật Bản: Thị trường Tokyo đang trong kỳ nghỉ năm mới nên Nikkei 225 giữ mức đóng cửa kỷ lục 61.060,46 điểm ngày 30/12, còn lợi suất trái phiếu chính phủ Nhật 10 năm theo CNBC ở mức 2,791%, ghi nhận ngày 31/12. Trong phiên giao dịch cuối năm của Mỹ, USD/JPY tăng từ 162,55 tối qua lên 162,97, tiến gần mốc 163 yên/USD. Dù BOJ đã nâng lãi suất lên 1,50% ngày 18/12, chênh lệch lợi suất với Mỹ tiếp tục mở rộng khi trái phiếu Mỹ bị bán tháo, và Bloomberg nhận định đồng yên yếu cùng lạm phát có thể buộc BOJ tăng lãi suất trong năm 2027 nhiều hơn dự báo. Trong giai đoạn thanh khoản mỏng đầu năm, rủi ro giới chức Nhật Bản cảnh báo hoặc can thiệp vẫn cao; một đợt đảo chiều mạnh của đồng yên có thể khiến các vị thế vay yên mua tài sản khác bị tháo gỡ, làm tăng biến động toàn cầu.",
      "5) Trung Quốc: Số liệu vĩ mô mới nhất vẫn là PMI chính thức tháng 12 công bố sáng 31/12: PMI sản xuất tăng nhẹ lên 49,5 từ 49,4 nhưng vẫn là tháng thứ ba liên tiếp dưới ngưỡng 50, PMI phi sản xuất trở lại 50,0 và PMI tổng hợp lên 50,4. Như vậy, dịch vụ và hoạt động chung có dấu hiệu ổn định, trong khi nhu cầu đối với khu vực sản xuất chưa phục hồi rõ. Chứng khoán đại lục khép lại năm 2026 tích cực trong phiên 31/12, với Shanghai tăng 0,76% lên 3.610,97 điểm và Shenzhen tăng 1,68% lên 10.497,77 điểm; Hang Seng tăng 0,22% trong phiên rút ngắn. Tỷ giá trung tâm USD/CNY gần nhất do PBoC ấn định ngày 31/12 là 6,6988. Trung Quốc nghỉ giao dịch hôm nay, và rủi ro địa chính trị quanh Đài Loan tăng trở lại sau thông điệp năm mới của ông Tập Cận Bình; PMI sản xuất RatingDog công bố ngày 04/01 sẽ cho biết thêm liệu khu vực tư nhân có cùng xu hướng với số liệu chính thức hay không.",
      "6) Vĩ mô khác (Mỹ, châu Âu, Địa chính trị, Hàng hóa & Tiền số): Chứng khoán Mỹ khép lại năm 2026 bằng phiên giảm thứ tư liên tiếp, với S&P 500 giảm 0,90% xuống 7.265,61 điểm, Nasdaq giảm 0,96% xuống 24.493,17 điểm, Dow giảm 0,88% xuống 49.520,78 điểm và VIX tăng 5,17% lên 17,69. Tính cả năm, S&P 500 vẫn tăng 6,1%, Nasdaq tăng 5,4% và Dow tăng 3%, nhưng chỉ số S&P 500 đã hình thành giao cắt giảm giữa đường trung bình 50 ngày và 200 ngày. Euro Stoxx 50 giảm 0,17% trong phiên 31/12. Ở thị trường hàng hóa, Brent vượt 90 USD do lo ngại Mỹ tấn công Iran và do rủi ro thủy lôi lan từ Hormuz sang Biển Đỏ; bảng giá CNBC đầu ngày 01/01 ghi nhận Brent ở 90,15 USD và WTI ở 80,64 USD/thùng. Vàng COMEX tăng 1,56% lên 3.588,9 USD/ounce nhờ nhu cầu trú ẩn lấn át tác động bất lợi của USD mạnh, bạc tăng 4,86% và đồng COMEX tăng gần 10% trước thời điểm thuế nhập khẩu có hiệu lực. Bitcoin ở mức 49.392 USD lúc 07:21 sáng nay, giảm khoảng 3% so với tối qua trong bối cảnh trái phiếu bị bán tháo.",
      "7) Kịch bản 24–72 giờ (qua kỳ nghỉ Tết Dương lịch): Kịch bản cơ sở (khoảng 50%) là chưa có hành động quân sự mới trong kỳ nghỉ, Brent dao động quanh 87–93 USD, lợi suất 10 năm Mỹ quanh 5,10–5,25% và DXY giữ ở vùng cao; khi giao dịch trở lại ngày 04/01, VN-Index có thể mở cửa thận trọng và giằng co trong vùng 1.556–1.585 điểm với thanh khoản thấp. Kịch bản rủi ro giảm (khoảng 30%) là Mỹ nối lại tấn công Iran hoặc thêm sự cố tàu thuyền ở Hormuz và Biển Đỏ, đẩy Brent lên trên 95 USD, kéo lợi suất và USD tăng thêm, khiến USD/VND chịu áp lực và VN-Index có nguy cơ thủng vùng 1.556 điểm. Kịch bản tích cực (khoảng 20%) là Qatar và Oman thúc đẩy được đàm phán hoặc ông Trump phát tín hiệu chưa hành động, giúp dầu và lợi suất hạ nhiệt; trong trường hợp đó, VN-Index có thể kiểm định lại vùng 1.585–1.600 điểm nếu khối ngoại tiếp tục mua ròng. Xác suất các kịch bản là đánh giá định tính, và các mốc cần theo dõi là tuyên bố từ Washington và Tehran, thông báo hàng hải của UKMTO, cùng động thái OMO của NHNN ngày 04/01."
    ]
  },
  "trading": {
    "badge": "CHIẾN LƯỢC TRADING · GÓC NHÌN CẤU TRÚC",
    "title": "Phòng thủ trước rủi ro khoảng trống giá trong kỳ nghỉ Tết Dương lịch",
    "body": "VN-Index khép lại năm 2026 ở 1.579,95 điểm, ngay dưới vùng kháng cự 1.580–1.585 điểm, trong khi hỗ trợ gần nằm ở 1.573 điểm và đáy ngắn hạn là 1.556 điểm của phiên 28/12. Sau phiên giảm thứ tư liên tiếp của chứng khoán Mỹ, lợi suất 10 năm ở 5,20% và Brent trên 90 USD, cán cân rủi ro cho phiên mở cửa 04/01 nghiêng về hướng tiêu cực hơn so với tối qua. Dòng tiền ngoại vẫn mua ròng nhóm ngân hàng trong phiên cuối năm và nhóm dầu khí có thể hưởng lợi từ giá dầu cao, trong khi hàng không, bất động sản và doanh nghiệp vay nợ bằng USD dễ chịu tác động từ chi phí nhiên liệu, lãi suất và tỷ giá. Với lợi suất Mỹ ở mức cao, việc chờ phản ứng của chỉ số tại vùng 1.573 điểm và 1.556 điểm trong phiên đầu năm sẽ cung cấp tín hiệu rõ hơn; một phiên đóng cửa trên 1.600 điểm kèm thanh khoản cải thiện mới cho thấy cấu trúc hồi phục vững hơn. Việc hạn chế đòn bẩy qua các ngày nghỉ vẫn là cách tiếp cận thận trọng. Đây là góc nhìn cấu trúc thị trường, không phải khuyến nghị đầu tư."
  },
  "sources": "Nguồn dữ liệu: CNBC (đóng cửa Mỹ 31/12, lợi suất, ngoại hối, hàng hóa, Bitcoin đến 07:21 ngày 01/01 giờ VN; tin thuế quan, Houthi, dầu và triển vọng thị trường); Yahoo Finance (lịch sử giá DXY); Coinbase (Bitcoin); Fed (thông cáo, biên bản FOMC); Frenzy Capital và CME FedWatch dẫn qua CNBC (xác suất lãi suất); InvestingLive (trợ cấp thất nghiệp); Reuters (repo cuối năm của Fed); SIFMA (lịch đóng cửa trái phiếu); Bộ Tài chính Mỹ; Thương hiệu & Công luận, Báo Đầu tư và Nhịp sống Thị trường/Vietcap (VN-Index, khối ngoại 31/12); NHNN qua tygiachoden.com và AriStock (OMO, lãi suất liên ngân hàng); Vietcombank (tỷ giá); gia.ai.vn (tỷ giá trung tâm, vàng SJC); Reuters và CGTN (PMI Trung Quốc, tỷ giá PBoC); BOJ và Bloomberg (Nhật Bản); Al Jazeera, New York Times, Anadolu, UKMTO, straits.live và hormuz.now (Iran, Hormuz, Biển Đỏ). Không phải khuyến nghị đầu tư.",
  "bottomLine": [
    "Kỳ nghỉ: hôm nay 01/01/2027, HOSE và HNX, ngân hàng Việt Nam, thị trường liên ngân hàng và thị trường Mỹ đều nghỉ Tết Dương lịch; không có OMO, và các số liệu giữ theo phiên gần nhất.",
    "Mỹ: S&P 500 đóng cửa năm 2026 ở 7.265,61 điểm (−0,90%), phiên giảm thứ tư liên tiếp; lợi suất 10 năm lên 5,20% sau phiên trái phiếu đóng cửa sớm, DXY ở 107,44 và xác suất Fed tăng lãi suất tháng 1 giữ ở 88%.",
    "Việt Nam: VN-Index chốt ngày 31/12 ở 1.579,95 điểm (+0,35%); theo AriStock, NHNN bơm ròng 28.132,25 tỷ đồng trong phiên đó, trong khi lãi suất liên ngân hàng kỳ hạn 1–2 tuần ngày 30/12 vẫn trên 11%.",
    "Năng lượng và địa chính trị: Brent vượt 90 USD khi Iran cảnh báo đáp trả không giới hạn và Ả Rập Xê Út cho biết Houthi thả thủy lôi ở Biển Đỏ; vàng tăng lên khoảng 3.589 USD/ounce. Không phải khuyến nghị đầu tư."
  ],
  "catalysts": [
    {
      "when": "Thứ Sáu 01/01 – Chủ nhật 03/01/2027",
      "what": "Việt Nam và Mỹ nghỉ Tết Dương lịch cuối tuần; thuế 15% của Mỹ với đồng tinh luyện có hiệu lực từ 01/01. Cần theo dõi quyết định của ông Trump về Iran, diễn biến tại Hormuz và Biển Đỏ, cùng thời điểm áp dụng thuế 35% với ô tô Canada."
    },
    {
      "when": "Thứ Hai 04/01/2027",
      "what": "Thị trường Việt Nam và Mỹ giao dịch trở lại; NHNN sẽ xử lý nhu cầu vốn khi các khoản OMO kỳ hạn 5 ngày từ cuối năm bắt đầu đáo hạn, và Trung Quốc công bố PMI sản xuất RatingDog."
    },
    {
      "when": "Thứ Ba 05/01/2027",
      "what": "Mỹ công bố báo cáo JOLTS tháng 11 lúc 22:00 giờ VN; Quốc hội Mỹ mới nhóm họp trong tuần đầu năm."
    },
    {
      "when": "26–27/01/2027",
      "what": "Kỳ họp FOMC đầu năm 2027; thị trường đang định giá khoảng 88% khả năng Fed tăng thêm 25 điểm cơ bản lên 4,25–4,50%."
    }
  ],
  "footer": {
    "left": "Macro Eco · Bản tin vĩ mô sáng · 01/01/2027",
    "source": "Fed · U.S. Treasury · ECB · BOJ · PBOC · NHNN · HOSE · Vietcombank/SJC · UKMTO — Không phải khuyến nghị đầu tư."
  }
};
