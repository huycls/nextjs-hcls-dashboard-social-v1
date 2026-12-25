/**
 * Bật/tắt toàn bộ phần dịch vụ (dashboard, đăng nhập, bảng giá, giới thiệu sản phẩm).
 * Mặc định tắt: site chỉ chạy như blog tin tức AI và công nghệ.
 * Mở lại: đặt NEXT_PUBLIC_SERVICES_ENABLED=true rồi build lại.
 */
export const SERVICES_ENABLED =
  process.env.NEXT_PUBLIC_SERVICES_ENABLED === "true";

/** Các route bị chuyển về trang chủ khi dịch vụ đang tắt (xem next.config.ts). */
export const SERVICE_ROUTE_SOURCES = [
  "/dashboard/:path*",
  "/login",
  "/pricing",
  "/about-us",
];

/** Trang danh sách bài: là trang chủ khi tắt dịch vụ, là /articles khi bật. */
export const BLOG_INDEX_PATH = SERVICES_ENABLED ? "/articles" : "/";
