# Quy tắc chung khi phát triển dự án Vườn Hường (Next.js)

Mọi thay đổi code phải tuân thủ các quy tắc dưới đây.

## 1. Layout và Page luôn là Server Component

- Tất cả file trong `src/app/.../layout.tsx` và `src/app/.../page.tsx` **không được** có `"use client"`.
- Chỉ dùng Server Component để fetch dữ liệu, render HTML tĩnh, và truyền props xuống client component.
- Nếu cần interactivity (click, state, effect), hãy tách ra client component theo quy tắc #2.

## 2. Nếu Page cần Client Component → tách vào `src/components/(tên màn)/Component.tsx`

- Khi một trang cần trạng thái/client-side interactivity, không viết `"use client"` trực tiếp trong `page.tsx`.
- Tách phần tương tác ra component riêng ở: `src/components/(tên-man-hinh)/Component.tsx`.
- Ví dụ: màn hình đăng nhập (`/vi/login`) có `LoginForm` client component nằm ở `src/components/auth/LoginForm.tsx`, còn `page.tsx` chỉ là server component render layout + truyền props.

Cấu trúc tham khảo:

```
src/app/[lang]/(main)/
├── layout.tsx   ← Server Component
└── page.tsx     ← Server Component

src/components/auth/
├── LoginForm.tsx   ← Client Component ("use client")
├── LoginLayout.tsx ← Client Component ("use client")
├── RegisterLayout.tsx ← Client Component ("use client")
└── ForgotLayout.tsx  ← Client Component ("use client")
```

## 3. Trước khi bàn giao (mỗi khi xong 1 prompt)

Luôn chạy lại toàn bộ kiểm tra sau khi viết/xong sửa code:

```bash
# 1. Kiểm tra TypeScript
npx tsc --noEmit

# 2. Chạy ESLint (bao gồm cả lỗi và cảnh báo), check và fix hết
npm run lint

# 3. Chạy build production để đảm bảo prerender không lỗi
npm run build
```

Chỉ bàn giao khi cả 3 lệnh trên đều không báo lỗi và không còn cảnh báo Tailwind CSS (arbitrary values không cần thiết, class conflits, ...).

## 4. CSS Tailwind không được bị cảnh báo

- Không sử dụng arbitrary values (ví dụ `w-[37px]`, `text-[17px]`) trừ khi thực sự cần và không có giá trị trong theme.
- Ưu tiên sử dụng các utility class đã có sẵn trong `tailwind.config` / `@theme inline` của `globals.css` (màu `rose-*`, `plum-*`, font `font-display`, `font-sans`, shadow `shadow-floral-card`, ...).
- Không dùng `@apply` vào các class không tồn tại hoặc tạo class động qua template string đối với Tailwind JIT.
- Không để class CSS không dùng hoặc class conflits (ví dụ cùng lúc `bg-white` và `bg-rose-surface`).
- Sau khi viết CSS, chạy `npm run build` — nếu Tailwind báo cảnh báo unused/unknown class phải sửa ngay.

## 5. Import alias

- Sử dụng `@/` trỏ đến `src/`: `import { X } from "@/components/auth/LoginForm"`.
- Với asset tĩnh trong `public/`, dùng alias `@public/`: `import mailIcon from "@public/images/auth/icon/mail.svg"`.
- Không dùng đường dẫn tương đối dài `../../../../`.

## 6. Tổ chức component, tái sử dụng & đặt tên

- Ưu tiên sử dụng các component có sẵn trong `src/components/common/...` để thống nhất UI/UX và logic (ví dụ `InputForm`, `TextareaForm`, `SelectForm`, `CheckboxForm`, `FloralLogo`, `LanguageSwitcher`, ...).
- Component chỉ dùng trong **một màn** → tạo riêng trong thư mục của màn đó: `src/components/(tên-màn)/`.
- Component dùng chung ở **nhiều nơi** → viết trong `src/components/common/`.
- Không nhân bản một component dùng chung thành bản riêng ở từng màn nếu chức năng giống nhau; hãy mở rộng props của component chung khi cần biến thể.
- Component client: PascalCase, ví dụ `LoginForm.tsx`, `InputForm.tsx`.
- Layout/Page: kebab-case hoặc theo quy ước Next.js (`layout.tsx`, `page.tsx`).
- Thư mục nhóm component theo màn hình: `src/components/auth/`, `src/components/home/`, ...

## 7. Icon và SVG

- Không viết `<svg>` trực tiếp trong JSX/TSX và không tạo component chứa SVG inline cho icon.
- Mỗi icon phải là một file `.svg` đặt trong `public/images/(tên-màn)/icon/`.
  - Ví dụ: `public/images/auth/icon/mail.svg`, `public/images/home/icon/search.svg`.
  - Icon dùng trong component chung đặt tại `public/images/common/icon/`.
- Khi sử dụng icon, dùng import tĩnh file SVG đó trong component thay vì hardcode chuỗi đường dẫn rải rác hoặc copy SVG vào code.
- Tên file icon dùng kebab-case, ví dụ `arrow-right.svg`, `check-badge.svg`.

## 8. Logic validate, xử lý form và API

- Logic validate (schema, rule kiểm tra dữ liệu), submit handler và logic gọi API của form phải viết trực tiếp tại nơi sử dụng form (component chứa form đó).
- Không tách riêng thành file `.ts` như `validation.ts`, `schema.ts`, `auth-schema.ts`, `handle.ts`, `api.ts` ... chỉ để chứa code validate/handle/API của một form.
- Viết code đủ cho chức năng được yêu cầu, tránh tạo thêm abstraction hoặc tách file không cần thiết.

---

Nếu không chắc chắn quy tắc nào, hãy hỏi trước khi viết code.
