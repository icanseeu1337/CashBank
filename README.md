What's up!!





\#  Cashbank — Personal Finance \& Savings PWA



&#x20;\*\*Language / Ngôn ngữ:\*\* \[English](#-english) | \[Tiếng Việt](#-tiếng-việt)



\---



\## 🇺🇸 English



\*\*Cashbank\*\* is a lightweight, offline-first Progressive Web App (PWA) designed to track personal cash flow across two spending wallets (\*\*Bank\*\*, \*\*Cash\*\*) and a dedicated \*\*Savings\*\* fund, complete with visual transaction history and monthly analytics.



\###  Key Features



\- \*\*Dual-Wallet Management (Cashbank):\*\* Track individual and combined balances for \*\*Bank\*\*, \*\*Cash\*\*, and \*\*Total\*\*.

\- \*\*Bi-Directional Savings Sync (Savings):\*\* \*\*DEPOSIT\*\* and \*\*WITHDRAW\*\* funds directly to and from your Bank or Cash balances.

\- \*\*Fast Amount Entry:\*\* Includes a quick `000` multiplier button and customizable quick-amount chips (`+100k`, `+500k`, etc.) that can be added or removed anytime.

\- \*\*Smart Transaction History (History):\*\* Color-coded entries with clear flow indicators (`B`, `C`, `B->S`, `C->S`, `S->B`, `S->C`).

\- \*\*Monthly Analytics (Month):\*\* Separates actual income, actual expenses, and net monthly savings.

\- \*\*Safety Constraints \& Backup:\*\* Prevents negative balances, supports synchronized \*\*Undo\*\*, and provides `.json` data export/import.

\- \*\*Installable PWA:\*\* Install directly onto your mobile home screen (Android/iOS) or desktop for full-screen, offline usage.



\###  How It Works \& Data Flow



Every action automatically updates balances, history, and monthly statistics across all four modules (\*\*Cashbank\*\*, \*\*Savings\*\*, \*\*History\*\*, \*\*Month\*\*):



| Action | Selected Source | Spending Wallet (`Bank` / `Cash`) | Savings Fund (`Total Savings`) | History Log (`History`) | Monthly Stats (`Month`) |

| :--- | :--- | :--- | :--- | :--- | :--- |

| \*\*INCOME\*\* \*(Cashbank)\* | Bank / Cash | \*\*Increases\*\* (`+`) | Unchanged | `B` or `C` — \*\*Green\*\* (`+`) | \*\*Increases\*\* \*Monthly Income\* |

| \*\*REFUND\*\* \*(Cashbank)\* | Bank / Cash | \*\*Increases\*\* (`+`) | Unchanged | `B` or `C` — \*\*Blue\*\* (`+`) | \*\*Decreases\*\* \*Monthly Expenses\* (min `0`) |

| \*\*EXPENSE\*\* \*(Cashbank)\* | Bank / Cash | \*\*Decreases\*\* (`-`) | Unchanged | `B` or `C` — \*\*Red\*\* (`-`) | \*\*Increases\*\* \*Monthly Expenses\* |

| \*\*DEPOSIT\*\* \*(Savings)\* | Bank / Cash | \*\*Decreases\*\* (`-`) | \*\*Increases\*\* (`+`) | `B->S` or `C->S` — \*\*Red\*\* (`-`) | \*\*Increases\*\* \*Monthly Savings\* |

| \*\*WITHDRAW\*\* \*(Savings)\* | Bank / Cash | \*\*Increases\*\* (`+`) | \*\*Decreases\*\* (`-`) | `S->B` or `S->C` — \*\*Blue\*\* (`+`) | \*\*Decreases\*\* \*Monthly Savings\* (can be negative) |



\###  Analytics Rules \& Validation Logic



1\. \*\*Monthly Statistics (`Month`):\*\*

&#x20;  - \*\*Monthly Income:\*\* Aggregates actual income transactions (`INCOME`) only.

&#x20;  - \*\*Monthly Expenses:\*\* Calculates net spending (`EXPENSE` minus `REFUND`), excluding transfers made to Savings.

&#x20;  - \*\*Monthly Savings:\*\* Calculates net monthly savings (`DEPOSIT` minus `WITHDRAW`). If withdrawals exceed deposits in a given month, this value displays as a \*\*negative number in red\*\*.

2\. \*\*Balance \& Input Validation:\*\*

&#x20;  - \*\*Overdraft Protection:\*\* Blocks `EXPENSE` or `DEPOSIT` actions if the entered amount exceeds the available `Bank` or `Cash` balance.

&#x20;  - \*\*Savings Withdrawal Limit:\*\* Blocks `WITHDRAW` actions if the entered amount exceeds `Total Savings`.

&#x20;  - \*\*Input Sanitization:\*\* Rejects empty, zero, or invalid inputs with immediate user prompts.

3\. \*\*Data Management (`Settings`):\*\*

&#x20;  - \*\*Undo:\*\* Removes the most recent transaction in `History` and accurately reverts its impact across `Bank/Cash`, `Total Savings`, and `Month` stats.

&#x20;  - \*\*Clear History:\*\* Hides visible entries in the `History` table to keep the UI clean while preserving underlying records (`hiddenHistory`) so `Month` reports remain intact.

&#x20;  - \*\*Backup / Restore Data:\*\* Exports and restores all wallet balances, savings, transaction logs, currency settings, and custom quick chips via a local `.json` file.



\###  Installation \& Usage



1\. Open the hosted app URL in your browser (Chrome, Safari, or Edge).

2\. Tap \*\*Add to Home Screen\*\* or \*\*Install App\*\* to run it as a standalone offline application.

3\. Expand the \*\*SETTINGS\*\* card at the bottom to customize your currency code (default: `VND`), manage quick-amount chips, or back up your data.



\---



\## 🇻🇳 Tiếng Việt



\*\*Cashbank\*\* là ứng dụng web tiến bộ (PWA) gọn nhẹ, hoạt động hoàn toàn ngoại tuyến (Offline-first) giúp quản lý dòng tiền cá nhân giữa hai ví tiêu dùng (\*\*Bank\*\*, \*\*Cash\*\*) và quỹ tiết kiệm (\*\*Savings\*\*), kèm theo lịch sử giao dịch trực quan và thống kê theo tháng.



\###  Tính năng nổi bật



\- \*\*Quản lý ví tiêu dùng (Cashbank):\*\* Theo dõi riêng biệt và tổng hợp số dư của \*\*Bank\*\*, \*\*Cash\*\* và \*\*Total\*\*.

\- \*\*Quỹ tiết kiệm đồng bộ hai chiều (Savings):\*\* Nạp (\*\*DEPOSIT\*\*) và rút (\*\*WITHDRAW\*\*) tiền tiết kiệm liên thông trực tiếp với số dư Bank/Cash.

\- \*\*Nhập liệu siêu tốc:\*\* Hỗ trợ nút thêm nhanh `000` và dãy mệnh giá tùy chỉnh (`+100k`, `+500k`...) có thể thêm/xóa linh hoạt.

\- \*\*Lịch sử giao dịch thông minh (History):\*\* Phân loại màu sắc và ký hiệu luồng tiền rõ ràng (`B`, `C`, `B->S`, `C->S`, `S->B`, `S->C`).

\- \*\*Thống kê theo tháng (Month):\*\* Tách bạch thu nhập thực tế, chi tiêu thực tế và biến động tiết kiệm ròng hàng tháng.

\- \*\*Ràng buộc an toàn \& Sao lưu:\*\* Chặn giao dịch âm tiền, hoàn tác (\*\*Undo\*\*) đồng bộ, hỗ trợ sao lưu/khôi phục dữ liệu qua file `.json`.

\- \*\*Cài đặt như ứng dụng gốc (PWA):\*\* Hỗ trợ cài đặt trực tiếp lên màn hình chính điện thoại (Android/iOS) và máy tính, chạy mượt không cần mạng.



\###  Cơ chế hoạt động \& Biến động dữ liệu



Mọi thao tác trên ứng dụng đều tự động cập nhật đồng bộ giữa 4 phân khu chức năng (\*\*Cashbank\*\*, \*\*Savings\*\*, \*\*History\*\*, \*\*Month\*\*):



| Thao tác | Nguồn chọn | Ví tiêu dùng (`Bank` / `Cash`) | Quỹ tiết kiệm (`Total Savings`) | Lịch sử (`History`) | Thống kê tháng (`Month`) |

| :--- | :--- | :--- | :--- | :--- | :--- |

| \*\*INCOME\*\* \*(Cashbank)\* | Bank / Cash | \*\*Tăng\*\* (`+`) | Không đổi | `B` hoặc `C` — \*\*Xanh lá\*\* (`+`) | \*\*Tăng\*\* \*Monthly Income\* |

| \*\*REFUND\*\* \*(Cashbank)\* | Bank / Cash | \*\*Tăng\*\* (`+`) | Không đổi | `B` hoặc `C` — \*\*Xanh dương\*\* (`+`) | \*\*Giảm\*\* \*Monthly Expenses\* (tối thiểu `0`) |

| \*\*EXPENSE\*\* \*(Cashbank)\* | Bank / Cash | \*\*Giảm\*\* (`-`) | Không đổi | `B` hoặc `C` — \*\*Đỏ\*\* (`-`) | \*\*Tăng\*\* \*Monthly Expenses\* |

| \*\*DEPOSIT\*\* \*(Savings)\* | Bank / Cash | \*\*Giảm\*\* (`-`) | \*\*Tăng\*\* (`+`) | `B->S` hoặc `C->S` — \*\*Đỏ\*\* (`-`) | \*\*Tăng\*\* \*Monthly Savings\* |

| \*\*WITHDRAW\*\* \*(Savings)\* | Bank / Cash | \*\*Tăng\*\* (`+`) | \*\*Giảm\*\* (`-`) | `S->B` hoặc `S->C` — \*\*Xanh dương\*\* (`+`) | \*\*Giảm\*\* \*Monthly Savings\* (có thể âm) |



\###  Quy tắc thống kê \& Ràng buộc logic



1\. \*\*Thống kê theo tháng (`Month`):\*\*

&#x20;  - \*\*Monthly Income:\*\* Chỉ tổng hợp các khoản thu nhập thực tế (`INCOME`).

&#x20;  - \*\*Monthly Expenses:\*\* Chỉ tính chi tiêu thực tế (`EXPENSE` trừ đi `REFUND`), \*\*không\*\* tính các khoản chuyển tiền sang quỹ tiết kiệm.

&#x20;  - \*\*Monthly Savings:\*\* Tính giá trị tiết kiệm ròng trong tháng (`DEPOSIT` trừ đi `WITHDRAW`). Nếu trong tháng bạn rút tiền tiết kiệm ra nhiều hơn số tiền gửi vào, mục này sẽ hiển thị \*\*số âm màu đỏ\*\*.

2\. \*\*Ràng buộc an toàn số dư:\*\*

&#x20;  - \*\*Chặn chi vượt mức:\*\* Không cho phép thực hiện `EXPENSE` hoặc `DEPOSIT` nếu số tiền nhập lớn hơn số dư hiện có của ví `Bank` hoặc `Cash` tương ứng.

&#x20;  - \*\*Chặn rút vượt quỹ:\*\* Không cho phép `WITHDRAW` vượt quá số dư hiện có trong `Total Savings`.

&#x20;  - \*\*Kiểm tra dữ liệu đầu vào:\*\* Tự động từ chối và cảnh báo nếu ô nhập trống, bằng `0` hoặc chứa ký tự không hợp lệ.

3\. \*\*Quản lý dữ liệu (`Settings`):\*\*

&#x20;  - \*\*Undo:\*\* Xóa giao dịch gần nhất trên cùng của `History` và hoàn tác chính xác số dư ở cả `Bank/Cash`, `Total Savings` lẫn thống kê `Month`.

&#x20;  - \*\*Clear History:\*\* Chỉ ẩn danh sách hiển thị trong bảng `History` để gọn giao diện; toàn bộ dữ liệu giao dịch vẫn được lưu ngầm để đảm bảo báo cáo trong mục `Month` luôn chính xác.

&#x20;  - \*\*Backup / Restore Data:\*\* Xuất toàn bộ số dư, lịch sử, đơn vị tiền tệ và cấu hình chip mệnh giá ra file `.json` để lưu trữ hoặc chuyển sang thiết bị khác.



\###  Cài đặt \& Sử dụng



1\. Truy cập đường dẫn ứng dụng trên trình duyệt (Chrome, Safari, Edge).

2\. Chọn \*\*Thêm vào màn hình chính (Add to Home Screen)\*\* hoặc \*\*Cài đặt ứng dụng (Install App)\*\* để sử dụng ở chế độ toàn màn hình và ngoại tuyến.

3\. Mở thẻ \*\*SETTINGS\*\* ở cuối trang để tùy chỉnh đơn vị tiền tệ (mặc định: `VND`), quản lý các nút mệnh giá nhanh hoặc sao lưu dữ liệu định kỳ.

MADE WITH AI

