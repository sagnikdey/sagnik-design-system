/**
 * Icon Reference — Feather → Lucide
 *
 * Lucide is the maintained fork of Feather. All original Feather icon names
 * work in Lucide with PascalCase. A few were renamed — common ones listed below.
 *
 * Full list: https://lucide.dev/icons
 *
 * USAGE
 * ─────
 * import { ArrowRight, Search, X, ChevronDown } from 'lucide-react'
 * import { Icon, Button } from '@/design-system'
 *
 * // Standalone icon
 * <Icon icon={Search} size="md" color="secondary" />
 *
 * // In a Button
 * <Button iconLeft={Plus}>Add item</Button>
 * <Button iconRight={ArrowRight}>Continue</Button>
 * <Button iconLeft={Search} aria-label="Search" />   // icon-only
 *
 * SIZES
 * ─────
 * xs → 12px   (use in badges, tight UI)
 * sm → 14px   (use in small buttons, table rows)
 * md → 16px   (default, use in most UI)
 * lg → 20px   (use in large buttons, nav items)
 * xl → 24px   (use in empty states, hero sections)
 *
 * COLORS
 * ──────
 * inherit      → currentColor (default — inherits from parent text color)
 * primary      → --color-text-primary
 * secondary    → --color-text-secondary
 * tertiary     → --color-text-tertiary
 * disabled     → --color-text-disabled
 * inverse      → white (for icons inside filled/colored buttons)
 * brand        → --color-primary-main
 * brand-dark   → --color-primary-dark
 * brand-light  → --color-primary-light
 * success      → --color-success-main
 * warning      → --color-warning-main
 * error        → --color-error-main
 * info         → --color-info-main
 *
 * FEATHER → LUCIDE NAME CHANGES (renamed icons)
 * ──────────────────────────────────────────────
 * Feather name          → Lucide name
 * ──────────────────────────────────
 * activity              → Activity           (same)
 * alert-circle          → AlertCircle        (same)
 * alert-triangle        → AlertTriangle      (same)
 * arrow-left            → ArrowLeft          (same)
 * arrow-right           → ArrowRight         (same)
 * check                 → Check              (same)
 * check-circle          → CheckCircle        (same)
 * chevron-down          → ChevronDown        (same)
 * chevron-left          → ChevronLeft        (same)
 * chevron-right         → ChevronRight       (same)
 * chevron-up            → ChevronUp          (same)
 * clipboard             → Clipboard          (same)
 * clock                 → Clock              (same)
 * copy                  → Copy               (same)
 * download              → Download           (same)
 * edit                  → Pencil             ← RENAMED
 * edit-2                → PenLine            ← RENAMED
 * edit-3                → Pen                ← RENAMED
 * external-link         → ExternalLink       (same)
 * eye                   → Eye                (same)
 * eye-off               → EyeOff             (same)
 * file                  → File               (same)
 * filter                → Filter             (same)
 * grid                  → LayoutGrid         ← RENAMED
 * heart                 → Heart              (same)
 * help-circle           → HelpCircle         (same)
 * home                  → Home               (same)
 * image                 → Image              (same)
 * info                  → Info               (same)
 * layers                → Layers             (same)
 * layout                → Layout             (same)
 * link                  → Link               (same)
 * list                  → List               (same)
 * loader                → Loader             (same)
 * lock                  → Lock               (same)
 * log-in                → LogIn              (same)
 * log-out               → LogOut             (same)
 * mail                  → Mail               (same)
 * map-pin               → MapPin             (same)
 * menu                  → Menu               (same)
 * message-circle        → MessageCircle      (same)
 * message-square        → MessageSquare      (same)
 * minus                 → Minus              (same)
 * more-horizontal       → MoreHorizontal     (same)
 * more-vertical         → MoreVertical       (same)
 * paperclip             → Paperclip          (same)
 * pause                 → Pause              (same)
 * play                  → Play               (same)
 * plus                  → Plus               (same)
 * refresh-cw            → RefreshCw          (same)
 * search                → Search             (same)
 * send                  → Send               (same)
 * settings              → Settings           (same)
 * share                 → Share              (same)
 * shield                → Shield             (same)
 * slash                 → Slash              (same)
 * sliders               → SlidersHorizontal  ← RENAMED
 * star                  → Star               (same)
 * trash                 → Trash              (same)
 * trash-2               → Trash2             (same)
 * trending-up           → TrendingUp         (same)
 * type                  → Type               (same)
 * upload                → Upload             (same)
 * user                  → User               (same)
 * users                 → Users              (same)
 * x                     → X                  (same)
 * x-circle              → XCircle            (same)
 * zap                   → Zap                (same)
 * zoom-in               → ZoomIn             (same)
 * zoom-out              → ZoomOut            (same)
 */

// Re-export commonly used icons so you can import from design system
// instead of lucide-react directly (optional — keeps imports consistent)
export {
  // Navigation
  ArrowLeft, ArrowRight, ArrowUp, ArrowDown,
  ChevronLeft, ChevronRight, ChevronUp, ChevronDown,
  ExternalLink, Link, Menu, MoreHorizontal, MoreVertical,

  // Actions
  Check, X, Plus, Minus, Copy, Download, Upload,
  Edit2 as Edit, Trash2, Share, Send, RefreshCw,
  Search, Filter, SlidersHorizontal as Sliders,

  // Status
  AlertCircle, AlertTriangle, CheckCircle, XCircle,
  Info, HelpCircle, Loader, Zap,

  // Media
  Eye, EyeOff, Image, Play, Pause,

  // Communication
  Mail, MessageCircle, MessageSquare, Bell,

  // User
  User, Users, Lock, Unlock, LogIn, LogOut, Shield,

  // Files & Data
  File, Clipboard, Paperclip, Layers, LayoutGrid as Grid,

  // Misc
  Home, MapPin, Star, Heart, Settings, Clock,
  Calendar, Tag, Bookmark, Flag,
} from 'lucide-react';
