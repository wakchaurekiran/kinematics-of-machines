import json
import os
import math
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, Rectangle, Polygon, FancyBboxPatch
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(ROOT, "scripts", ".cache", "unit1_data.json")
FIG_DIR = os.path.join(ROOT, "scripts", ".cache", "ppt_figs")
OUT_PPTX = os.path.join(ROOT, "public", "downloads", "unit-01", "Unit_01_Lecture_Presentation.pptx")
LOGO_PATH = os.path.join(ROOT, "public", "images", "sanjivani-university-logo.png")

os.makedirs(FIG_DIR, exist_ok=True)
os.makedirs(os.path.dirname(OUT_PPTX), exist_ok=True)

with open(DATA_PATH, "r", encoding="utf-8") as f:
    DATA = json.load(f)

# Color Palette (Sanjivani Academic Theme aligned with KineLab)
NAVY = RGBColor(15, 76, 129)      # #0F4C81
SKY = RGBColor(2, 132, 199)       # #0284C7
EMERALD = RGBColor(5, 150, 105)   # #059669
AMBER = RGBColor(217, 119, 6)     # #D97706
ROSE = RGBColor(220, 38, 38)      # #DC2626
INK = RGBColor(30, 41, 59)        # #1E293B
MUTED = RGBColor(100, 116, 139)   # #64748B
BG_LIGHT = RGBColor(248, 250, 252)# #F8FAFC
WHITE = RGBColor(255, 255, 255)
BORDER_GRAY = RGBColor(203, 213, 225)
SOFT_BLUE = RGBColor(240, 249, 255)
SOFT_AMBER = RGBColor(255, 251, 235)
SOFT_GREEN = RGBColor(236, 253, 245)


from PIL import Image
import io

def fig_to_pil(fig, dpi=150):
    buf = io.BytesIO()
    fig.savefig(buf, format="png", bbox_inches="tight", dpi=dpi, facecolor=fig.get_facecolor())
    buf.seek(0)
    im = Image.open(buf).convert("P", palette=Image.ADAPTIVE, colors=128)
    plt.close(fig)
    return im


def save_gif(frames, out_path, duration=55):
    frames[0].save(out_path, save_all=True, append_images=frames[1:], duration=duration, loop=0, optimize=True)
    return out_path


def make_figs():
    """Render high-DPI static diagrams & smooth animated GIF kinematics for PowerPoint Slide Show."""
    paths = {}

    # 1. Theory of Machines Hierarchy + Virtual Work
    fig, ax = plt.subplots(figsize=(5.6, 3.8), dpi=260)
    ax.set_xlim(0, 10); ax.set_ylim(0, 7); ax.axis("off")
    boxes = [
        (3.0, 5.7, 4.0, 0.9, "#0F4C81", "Theory of Machines", "white"),
        (0.4, 3.6, 4.1, 1.1, "#0284C7", "Kinematics\n(Geometry of Motion;\nNo Mass / Forces)", "white"),
        (5.5, 3.6, 4.1, 1.1, "#059669", "Dynamics\n(Motion + Forces)", "white"),
        (3.8, 1.3, 2.7, 1.1, "#D97706", "Statics\n(Equilibrium,\nZero Velocity)", "white"),
        (6.9, 1.3, 2.8, 1.1, "#DC2626", "Kinetics\n(Inertia Forces\nma & Iα)", "white"),
    ]
    for x, y, w, h, fc, txt, tc in boxes:
        ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.12", fc=fc, ec="none"))
        ax.text(x + w/2, y + h/2, txt, ha="center", va="center", color=tc, fontsize=9, fontweight="bold")
    for x1, y1, x2, y2 in [(4.3, 5.7, 2.45, 4.82), (5.7, 5.7, 7.55, 4.82), (7.0, 3.6, 5.15, 2.52), (8.1, 3.6, 8.3, 2.52)]:
        ax.annotate("", xy=(x2, y2), xytext=(x1, y1), arrowprops=dict(arrowstyle="->", lw=2, color="#334155"))
    ax.add_patch(FancyBboxPatch((0.3, 0.2), 9.4, 0.75, boxstyle="round,pad=0.08", fc="#EFF6FF", ec="#93C5FD", lw=1.2))
    ax.text(5.0, 0.58, "Quasi-Static Link:   τ_in ω_in = F_out v_out  ⇒  IMA = F_out / F_in = v_in / v_out",
            ha="center", va="center", color="#0F4C81", fontsize=8.8, fontweight="bold")
    p = os.path.join(FIG_DIR, "fig1_tom_tree.png")
    fig.savefig(p, bbox_inches="tight", dpi=260); plt.close(fig)
    paths["tom_tree"] = p

    # 2. Animated GIF: Excavator + Landing Gear Toggle
    frames2 = []
    for k in range(28):
        osc = math.sin(2 * math.pi * k / 28)
        dep = 0.5 + 0.5 * osc
        fig, axes = plt.subplots(1, 2, figsize=(6.2, 3.2), dpi=135)
        ax = axes[0]; ax.set_xlim(0, 10); ax.set_ylim(0, 7); ax.axis("off")
        ax.set_title("Excavator Arm + Bucket Loop", fontsize=9.2, fontweight="bold", color="#0F4C81")
        b_ang = 0.88 + 0.22 * osc
        s_ang = -0.52 + 0.28 * osc
        bx, by = 1.8 + 3.6*math.cos(b_ang), 1.2 + 3.6*math.sin(b_ang)
        sx, sy = bx + 3.2*math.cos(s_ang), by + 3.2*math.sin(s_ang)
        ax.plot([1, 3.2], [1.2, 1.2], color="#334155", lw=6)
        ax.plot([1.8, bx], [1.2, by], color="#0284C7", lw=5, solid_capstyle="round")
        ax.plot([bx, sx], [by, sy], color="#059669", lw=5, solid_capstyle="round")
        ax.plot([2.8, (1.8+bx)/2], [1.2, (1.2+by)/2], color="#D97706", lw=3.5)
        ax.add_patch(Polygon([(sx, sy), (sx+1.3, sy-0.5), (sx+0.6, sy-1.6), (sx-0.4, sy-0.9)], fc="#FEE2E2", ec="#DC2626", lw=2))
        for px, py in [(1.8, 1.2), (bx, by), (sx, sy)]:
            ax.add_patch(Circle((px, py), 0.24, fc="white", ec="#0F172A", lw=2, zorder=5))
        ax.text(5.0, 0.25, "M = 3 planar DOF (3 cylinders)", ha="center", fontsize=8, fontweight="bold")

        ax = axes[1]; ax.set_xlim(0, 10); ax.set_ylim(0, 7); ax.axis("off")
        ax.set_title("Nose Landing Gear Toggle", fontsize=9.2, fontweight="bold", color="#0F4C81")
        st_a = 0.22 + 1.35 * dep
        wx, wy = 3.2 + 3.7*math.cos(st_a), 5.6 - 3.7*math.sin(st_a)
        ax.plot([1.0, 9.0], [5.6, 5.6], color="#64748B", ls="--", lw=2.5)
        ax.plot([3.2, wx], [5.6, wy], color="#0284C7", lw=5.5)
        kx, ky = 5.4, 5.6 - 1.3*dep
        ax.plot([(3.2+wx)/2, kx, 7.8], [(5.6+wy)/2, ky, 5.6], color="#059669", lw=4)
        ax.add_patch(Circle((wx, wy), 0.65, fc="#1E293B"))
        ax.add_patch(Circle((kx, ky), 0.23, fc="#DC2626", ec="white", lw=1.5, zorder=5))
        ax.text(5.0, 0.25, "LOCKED Over-Centre" if dep > 0.85 else "Deploying Gear (M=1)", ha="center", fontsize=8, color="#DC2626" if dep > 0.85 else "#334155", fontweight="bold")
        fig.tight_layout()
        frames2.append(fig_to_pil(fig, dpi=135))
    paths["apps"] = save_gif(frames2, os.path.join(FIG_DIR, "fig2_apps.gif"), duration=75)

    # 3. Link Orders + Coincident Joint
    fig, ax = plt.subplots(figsize=(5.6, 3.6), dpi=260)
    ax.set_xlim(0, 12); ax.set_ylim(0, 7); ax.axis("off")
    ax.plot([0.8, 3.2], [5.2, 5.2], color="#0284C7", lw=6)
    for x in [0.8, 3.2]: ax.add_patch(Circle((x, 5.2), 0.22, fc="white", ec="#0F172A", lw=2, zorder=4))
    ax.text(2.0, 4.3, "Binary Link (2 nodes)", ha="center", fontsize=8.5, fontweight="bold")
    tri = Polygon([(4.6, 4.5), (7.0, 4.5), (5.8, 6.2)], fc="#D1FAE5", ec="#059669", lw=2.5)
    ax.add_patch(tri)
    for px, py in [(4.6, 4.5), (7.0, 4.5), (5.8, 6.2)]: ax.add_patch(Circle((px, py), 0.22, fc="white", ec="#0F172A", lw=2, zorder=4))
    ax.text(5.8, 3.8, "Ternary Link (3 nodes)", ha="center", fontsize=8.5, fontweight="bold")
    quad = Polygon([(8.6, 4.5), (10.9, 4.5), (11.2, 6.1), (8.9, 6.1)], fc="#FEF3C7", ec="#D97706", lw=2.5)
    ax.add_patch(quad)
    for px, py in [(8.6, 4.5), (10.9, 4.5), (11.2, 6.1), (8.9, 6.1)]: ax.add_patch(Circle((px, py), 0.22, fc="white", ec="#0F172A", lw=2, zorder=4))
    ax.text(9.9, 3.8, "Quaternary Link (4 nodes)", ha="center", fontsize=8.5, fontweight="bold")
    ax.plot([2.5, 5.8], [1.2, 2.3], color="#0284C7", lw=5)
    ax.plot([5.8, 9.2], [2.3, 1.3], color="#059669", lw=5)
    ax.plot([5.8, 6.1], [2.3, 0.7], color="#D97706", lw=5)
    ax.add_patch(Circle((5.8, 2.3), 0.28, fc="#DC2626", ec="white", lw=2, zorder=5))
    ax.text(6.0, 2.85, "Coincident Pin (k = 3 links meeting)  ⇒  j_eq = k − 1 = 2 binary R pairs",
            ha="center", fontsize=8.8, fontweight="bold", color="#DC2626")
    p = os.path.join(FIG_DIR, "fig3_links.png")
    fig.savefig(p, bbox_inches="tight", dpi=260); plt.close(fig)
    paths["links"] = p

    # 4. Animated GIF: Mobility Failures / Paradoxes
    frames4 = []
    for k in range(24):
        shift = 0.85 * math.sin(2 * math.pi * k / 24)
        fig, axes = plt.subplots(2, 2, figsize=(6.2, 4.2), dpi=135)
        titles = [
            ("1. Triple Parallelogram\n(M_form = 0, F_act = 1)", "#0284C7"),
            ("2. Rolling Discs (No Slip)\n(M_form = 0, F_act = 1)", "#059669"),
            ("3. 3P Wedge Closed Loop\n(M_form = 0, F_act = 1)", "#D97706"),
            ("4. Spatial 4R Hooke Joint\n(M_form = −2, F_act = 1)", "#DC2626"),
        ]
        for idx, ax in enumerate(axes.flat):
            ax.set_xlim(0, 10); ax.set_ylim(0, 6); ax.axis("off")
            ax.set_title(titles[idx][0], fontsize=8.3, fontweight="bold", color=titles[idx][1])
            if idx == 0:
                ax.plot([1.5, 8.5], [1.2, 1.2], color="#475569", ls="--", lw=2)
                for x in [2, 5, 8]: ax.plot([x, x+0.7+shift], [1.2, 4.6], color="#0284C7", lw=3.5)
                ax.plot([2.7+shift, 8.7+shift], [4.6, 4.6], color="#059669", lw=4)
            elif idx == 1:
                ax.plot([2, 8], [1.5, 1.5], color="#475569", lw=3)
                ax.add_patch(Circle((3.6, 3.0), 1.4, fc="#D1FAE5", ec="#059669", lw=2.5))
                ax.add_patch(Circle((6.4, 3.0), 1.4, fc="#DBEAFE", ec="#0284C7", lw=2.5))
                a1 = 2 * math.pi * k / 24
                ax.plot([3.6, 3.6+1.2*math.cos(a1)], [3.0, 3.0+1.2*math.sin(a1)], color="#059669", lw=2.5)
                ax.plot([6.4, 6.4+1.2*math.cos(-a1)], [3.0, 3.0+1.2*math.sin(-a1)], color="#0284C7", lw=2.5)
            elif idx == 2:
                ax.add_patch(Polygon([(2, 1.2), (8, 1.2), (5, 4.8)], fc="#FEF3C7", ec="#D97706", lw=2.5))
                ax.plot([3.3+0.5*shift, 6.7+0.5*shift], [2.7, 2.7], color="#92400E", lw=2.5)
                ax.text(5, 1.9, "P-only translation", ha="center", fontsize=7.5, fontweight="bold")
            elif idx == 3:
                ax.plot([1.5, 8.5], [3.0, 3.0], color="#475569", ls="-.", lw=1.5)
                ax.plot([5.0, 5.0], [0.8, 5.2], color="#475569", ls="-.", lw=1.5)
                ax.add_patch(Circle((5.0, 3.0), 1.6, fc="none", ec="#DC2626", lw=2.5))
                ax.text(5.0, 3.0, "λ = 3 Sphere\nAxes Meet O", ha="center", fontsize=7.5, fontweight="bold", color="#DC2626")
        fig.tight_layout()
        frames4.append(fig_to_pil(fig, dpi=135))
    paths["paradoxes"] = save_gif(frames4, os.path.join(FIG_DIR, "fig4_paradoxes.gif"), duration=75)

    # 5. Animated GIF: Four-Bar + Live Tracking Gamma Marker
    L1, L2, L3, L4 = 140, 50, 125, 95
    th_arr = np.linspace(0, 360, 181)
    gam_arr = [math.degrees(math.acos(max(-1, min(1, (L3**2 + L4**2 - (L1**2 + L2**2 - 2*L1*L2*math.cos(math.radians(d))))/(2*L3*L4))))) for d in th_arr]
    frames5 = []
    for k in range(36):
        deg = k * 10
        th2 = math.radians(deg)
        Ax, Ay = L2*math.cos(th2), L2*math.sin(th2)
        dx, dy = L1 - Ax, -Ay; S = math.hypot(dx, dy)
        alpha = math.acos(max(-1, min(1, (S*S + L3*L3 - L4*L4)/(2*S*L3))))
        phi = math.atan2(dy, dx)
        th3 = phi + alpha; Bx, By = Ax + L3*math.cos(th3), Ay + L3*math.sin(th3)
        gam = math.degrees(math.acos(max(-1, min(1, (L3*L3 + L4*L4 - S*S)/(2*L3*L4)))))

        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(6.5, 3.1), dpi=135)
        ax1.set_xlim(-60, 175); ax1.set_ylim(-60, 145); ax1.set_aspect("equal"); ax1.axis("off")
        ax1.set_title(f"Four-Bar θ₂ = {deg}° | γ = {gam:.1f}°", fontsize=9, fontweight="bold", color="#0F4C81")
        ax1.plot([0, L1], [0, 0], color="#64748B", ls="--", lw=2)
        ax1.plot([0, Ax], [0, Ay], color="#0284C7", lw=4)
        ax1.plot([Ax, Bx], [Ay, By], color="#059669", lw=4)
        ax1.plot([L1, Bx], [0, By], color="#D97706", lw=4)
        for px, py in [(0,0), (L1,0), (Ax,Ay), (Bx,By)]:
            ax1.add_patch(Circle((px, py), 4, fc="white", ec="#0F172A", lw=1.8, zorder=5))

        ax2.axhspan(45, 135, color="#D1FAE5", alpha=0.65)
        ax2.plot(th_arr, gam_arr, color="#0284C7", lw=2.2)
        ax2.scatter([deg], [gam], color="#DC2626", s=45, zorder=5)
        ax2.set_title("360° Transmission Curve", fontsize=9, fontweight="bold", color="#0F4C81")
        ax2.set_xlabel("θ₂ (°)", fontsize=8); ax2.set_ylabel("γ (°)", fontsize=8)
        ax2.set_ylim(25, 155); ax2.set_xlim(0, 360); ax2.grid(alpha=0.25)
        fig.tight_layout()
        frames5.append(fig_to_pil(fig, dpi=135))
    paths["fourbar_gamma"] = save_gif(frames5, os.path.join(FIG_DIR, "fig5_fourbar_gamma.gif"), duration=55)

    # 6. Animated GIF: Crank & Slotted Lever vs Whitworth Quick-Return
    frames6 = []
    for k in range(36):
        ang = math.radians(k * 10)
        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(6.3, 3.1), dpi=135)
        # Crank & Slotted (A at (0, 0.2), C at (0, 2.7), r=1.3)
        ax1.set_xlim(-4.5, 4.5); ax1.set_ylim(-0.5, 6.0); ax1.axis("off")
        ax1.set_title("Crank & Slotted (r < d)", fontsize=8.8, fontweight="bold", color="#0F4C81")
        ax1.add_patch(Circle((0, 2.7), 1.3, fc="none", ec="#94A3B8", ls="--"))
        Bx, By = 1.3*math.cos(ang), 2.7 + 1.3*math.sin(ang)
        phi1 = math.atan2(By - 0.2, Bx)
        Px, Py = 4.6*math.cos(phi1), 0.2 + 4.6*math.sin(phi1)
        ax1.plot([0, Px], [0.2, Py], color="#059669", lw=4)
        ax1.plot([0, Bx], [2.7, By], color="#0284C7", lw=3.5)
        ax1.add_patch(Circle((Bx, By), 0.2, fc="#DC2626", zorder=5))
        ax1.add_patch(Circle((0, 0.2), 0.16, fc="#0F172A")); ax1.add_patch(Circle((0, 2.7), 0.16, fc="#0F172A"))

        # Whitworth (O at (0,0), C at (0, 1.2), r=2.1)
        ax2.set_xlim(-4.5, 6.2); ax2.set_ylim(-3, 4); ax2.axis("off")
        ax2.set_title("Whitworth Drag-Link (r > d)", fontsize=8.8, fontweight="bold", color="#0F4C81")
        ax2.add_patch(Circle((0, 1.2), 2.1, fc="none", ec="#94A3B8", ls="--"))
        ax2.plot([-4.2, 6.0], [0, 0], color="#64748B", ls="--", lw=1.2)
        Wx, Wy = 2.1*math.cos(ang), 1.2 + 2.1*math.sin(ang)
        phi2 = math.atan2(Wy, Wx)
        Px2, Py2 = 2.0*math.cos(phi2), 2.0*math.sin(phi2)
        rx2 = Px2 + math.sqrt(max(0.1, 3.6**2 - Py2**2))
        ax2.plot([0, 0], [0, 1.2], color="#475569", lw=3)
        ax2.plot([0, Wx], [1.2, Wy], color="#0284C7", lw=3.5)
        ax2.plot([-0.5*Wx, Px2], [-0.5*Wy, Py2], color="#D97706", lw=4)
        ax2.plot([Px2, rx2], [Py2, 0], color="#059669", lw=3.5)
        ax2.add_patch(Rectangle((rx2-0.4, -0.35), 0.8, 0.7, fc="#D1FAE5", ec="#059669", lw=1.8))
        ax2.add_patch(Circle((0,0), 0.16, fc="#0F172A")); ax2.add_patch(Circle((0,1.2), 0.16, fc="#0F172A"))
        fig.tight_layout()
        frames6.append(fig_to_pil(fig, dpi=135))
    paths["quickreturn"] = save_gif(frames6, os.path.join(FIG_DIR, "fig6_quickreturn.gif"), duration=55)

    # 7. Animated GIF: Double Slider-Crank Trio
    frames7 = []
    t_full = np.linspace(0, 2*np.pi, 100)
    for k in range(36):
        ang = 2 * math.pi * k / 36
        fig, axes = plt.subplots(1, 3, figsize=(6.8, 2.6), dpi=135)
        # Trammel
        ax = axes[0]; ax.set_xlim(-5, 5); ax.set_ylim(-3.5, 3.5); ax.axis("off")
        ax.set_title("1. Elliptical Trammel", fontsize=8.2, fontweight="bold", color="#0F4C81")
        ax.plot(3.2*np.cos(t_full), 1.4*np.sin(t_full), color="#059669", ls="--", lw=1.6)
        ax.plot([-4.4, 4.4], [0, 0], color="#CBD5E1", lw=4); ax.plot([0, 0], [-3.1, 3.1], color="#CBD5E1", lw=4)
        xA, yB = 4.6*math.cos(ang), 4.6*math.sin(ang)
        ax.plot([xA, 0], [0, yB], color="#0284C7", lw=3.5)
        ax.add_patch(Circle((3.2*math.cos(ang), 1.4*math.sin(ang)), 0.25, fc="#059669", zorder=5))
        # Scotch Yoke
        ax = axes[1]; ax.set_xlim(-4, 6); ax.set_ylim(-3.5, 3.5); ax.axis("off")
        ax.set_title("2. Scotch Yoke (SHM)", fontsize=8.2, fontweight="bold", color="#0F4C81")
        ax.add_patch(Circle((-1.0, 0), 1.6, fc="none", ec="#94A3B8", ls="--"))
        sx = -1.0 + 1.6*math.cos(ang); sy = 1.6*math.sin(ang)
        ax.plot([-1.0, sx], [0, sy], color="#0284C7", lw=3.5)
        ax.plot([sx, sx], [-1.8, 1.8], color="#D97706", lw=4)
        ax.plot([sx, sx+3.5], [0, 0], color="#059669", lw=4)
        ax.add_patch(Circle((sx, sy), 0.22, fc="#DC2626", zorder=5))
        # Oldham
        ax = axes[2]; ax.set_xlim(-4, 4); ax.set_ylim(-3.5, 3.5); ax.axis("off")
        ax.set_title("3. Oldham Thales 2θ", fontsize=8.2, fontweight="bold", color="#0F4C81")
        ax.add_patch(Circle((0, 0), 1.1, fc="none", ec="#DC2626", ls="--", lw=1.4))
        ocx, ocy = 1.1*math.cos(2*ang), 1.1*math.sin(2*ang)
        ax.add_patch(Circle((ocx, ocy), 2.1, fc="#FEF3C7", ec="#D97706", lw=2))
        ax.plot([-1.1, ocx], [0, ocy], color="#0284C7", lw=3)
        ax.plot([1.1, ocx], [0, ocy], color="#059669", lw=3)
        ax.add_patch(Circle((-1.1, 0), 0.22, fc="#0284C7")); ax.add_patch(Circle((1.1, 0), 0.22, fc="#059669"))
        ax.add_patch(Circle((ocx, ocy), 0.2, fc="#DC2626"))
        fig.tight_layout()
        frames7.append(fig_to_pil(fig, dpi=135))
    paths["doubleslider"] = save_gif(frames7, os.path.join(FIG_DIR, "fig7_doubleslider.gif"), duration=55)

    # 8. Animated GIF: Ackermann + Geneva + Toggle
    frames8 = []
    for k in range(30):
        ang = 2 * math.pi * k / 30
        th_g = -math.pi + 2*math.pi*k/30
        alpha_t = 0.12 + 0.45*(0.5 + 0.5*math.sin(ang))
        fig, axes = plt.subplots(1, 3, figsize=(6.8, 2.7), dpi=135)
        # Ackermann
        ax = axes[0]; ax.set_xlim(-5.5, 3.5); ax.set_ylim(-1, 6); ax.axis("off")
        ax.set_title("Ackermann ICR", fontsize=8.2, fontweight="bold", color="#0F4C81")
        icr_x = -4.6 + 1.8*math.sin(ang)
        ax.plot([-5.2, 3], [0.8, 0.8], color="#94A3B8", ls="--", lw=1.2)
        ax.add_patch(Rectangle((-0.2, 0.8), 2.4, 3.6, fc="#EFF6FF", ec="#0284C7", lw=1.8))
        ax.plot([-0.2, icr_x], [4.4, 0.8], color="#DC2626", ls="--", lw=1.3)
        ax.plot([2.2, icr_x], [4.4, 0.8], color="#059669", ls="--", lw=1.3)
        ax.add_patch(Circle((icr_x, 0.8), 0.22, fc="#DC2626"))
        # Geneva
        ax = axes[1]; ax.set_xlim(-3, 5); ax.set_ylim(-3.5, 3.5); ax.axis("off")
        ax.set_title("Geneva 4-Slot Index", fontsize=8.2, fontweight="bold", color="#0F4C81")
        ax.add_patch(Circle((2.1, 0), 2.1, fc="#D1FAE5", ec="#059669", lw=2))
        mu = math.sin(math.pi/4)
        w_off = -math.atan2(mu*math.sin(th_g), 1 - mu*math.cos(th_g)) if abs(th_g) <= math.pi/4 else (math.pi/4 if th_g < 0 else -math.pi/4)
        for j in range(4):
            a = j*math.pi/2 + w_off
            ax.plot([2.1, 2.1+2.05*math.cos(a)], [0, 2.05*math.sin(a)], color="#334155", lw=2.2)
        px, py = -0.85 + 2.1*math.cos(th_g), 2.1*math.sin(th_g)
        ax.plot([-0.85, px], [0, py], color="#0284C7", lw=3.8)
        ax.add_patch(Circle((px, py), 0.22, fc="#DC2626"))
        # Toggle
        ax = axes[2]; ax.set_xlim(-3.5, 3.5); ax.set_ylim(-1.5, 3.5); ax.axis("off")
        ax.set_title(f"Toggle IMA = {1/(2*math.tan(alpha_t)):.1f}×", fontsize=8.2, fontweight="bold", color="#0F4C81")
        rx = 2.8*math.cos(alpha_t); py_t = 2.8*math.sin(alpha_t)
        ax.plot([-rx, 0, rx], [0, py_t, 0], color="#0284C7", lw=4)
        ax.add_patch(Circle((0, py_t), 0.22, fc="#DC2626", zorder=5))
        ax.text(0, -0.7, "Locking Clamp Stroke", ha="center", fontsize=7.5, color="#059669", fontweight="bold")
        fig.tight_layout()
        frames8.append(fig_to_pil(fig, dpi=135))
    paths["special"] = save_gif(frames8, os.path.join(FIG_DIR, "fig8_special.gif"), duration=65)

    # 9. Animated GIF: Parallel 3-RRR + Delta Comparison
    frames9 = []
    for k in range(28):
        ang = 2 * math.pi * k / 28
        px, py = 0.55*math.cos(ang), 0.45*math.sin(ang)
        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(6.3, 3.0), dpi=135)
        ax1.set_xlim(-3.5, 3.5); ax1.set_ylim(-3, 3.5); ax1.axis("off")
        ax1.set_title("Planar 3-RRR Pose & Rays", fontsize=8.4, fontweight="bold", color="#0F4C81")
        base = [(-2.4, -1.8), (2.4, -1.8), (0, 2.6)]
        elbows = [(-1.5+0.2*px, -0.3+0.2*py), (1.5+0.2*px, -0.3+0.2*py), (0.3+0.2*px, 1.4+0.2*py)]
        plat = [(-0.7+px, -0.15+py), (0.7+px, -0.15+py), (px, 0.8+py)]
        ax1.add_patch(Polygon(base, fc="none", ec="#94A3B8", ls="--", lw=1.2))
        ax1.add_patch(Polygon(plat, fc="#D1FAE5", ec="#059669", lw=2))
        for b, e, pl in zip(base, elbows, plat):
            ax1.plot([b[0], e[0]], [b[1], e[1]], color="#0284C7", lw=3)
            ax1.plot([e[0], pl[0]], [e[1], pl[1]], color="#059669", lw=3)
            dx, dy = pl[0]-e[0], pl[1]-e[1]
            ax1.plot([e[0], pl[0]+dx*1.4], [e[1], pl[1]+dy*1.4], color="#DC2626", ls=":", lw=1.2)

        ax2.set_xlim(0, 10); ax2.set_ylim(0, 7); ax2.axis("off")
        ax2.set_title("Delta Robot Parallelogram", fontsize=8.4, fontweight="bold", color="#0F4C81")
        shift_x = 0.9*math.sin(ang); shift_y = 0.45*math.cos(ang)
        ax2.plot([1.5, 8.5], [6.0, 6.0], color="#334155", lw=5)
        ax2.plot([2.5, 3.6+0.4*shift_x], [6.0, 4.3+0.3*shift_y], color="#0284C7", lw=4)
        ax2.plot([7.5, 6.4+0.4*shift_x], [6.0, 4.3+0.3*shift_y], color="#0284C7", lw=4)
        ax2.plot([3.6+0.4*shift_x, 4.2+shift_x], [4.3+0.3*shift_y, 1.8+shift_y], color="#059669", lw=2.2)
        ax2.plot([6.4+0.4*shift_x, 5.8+shift_x], [4.3+0.3*shift_y, 1.8+shift_y], color="#059669", lw=2.2)
        ax2.add_patch(Rectangle((4.0+shift_x, 1.3+shift_y), 2.0, 0.5, fc="#FEF3C7", ec="#D97706", lw=2))
        ax2.text(5.0, 0.35, "Pure Translation (M=4)", ha="center", fontsize=8, fontweight="bold")
        fig.tight_layout()
        frames9.append(fig_to_pil(fig, dpi=135))
    paths["parallel"] = save_gif(frames9, os.path.join(FIG_DIR, "fig9_parallel.gif"), duration=65)

    return paths


def new_slide(prs, session_label, title, slide_num, total_slides=32):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    bg = slide.background.fill
    bg.solid()
    bg.fore_color.rgb = BG_LIGHT

    # Top Navy Header Bar
    hdr = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.86))
    hdr.fill.solid(); hdr.fill.fore_color.rgb = NAVY
    hdr.line.fill.background()

    # Sky accent strip
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0.86), Inches(13.333), Inches(0.05))
    bar.fill.solid(); bar.fill.fore_color.rgb = SKY
    bar.line.fill.background()

    # Session Tag Pill
    tb_tag = slide.shapes.add_textbox(Inches(0.5), Inches(0.07), Inches(10), Inches(0.24))
    p = tb_tag.text_frame.paragraphs[0]
    p.text = f"MEPC203 • UNIT I: FUNDAMENTALS OF KINEMATICS & MECHANISMS   |   {session_label.upper()}"
    p.font.name = "Calibri"; p.font.size = Pt(10); p.font.bold = True
    p.font.color.rgb = RGBColor(186, 230, 253)

    # Slide Title
    tb_t = slide.shapes.add_textbox(Inches(0.5), Inches(0.30), Inches(12.2), Inches(0.48))
    p = tb_t.text_frame.paragraphs[0]
    p.text = title
    p.font.name = "Calibri"; p.font.size = Pt(22); p.font.bold = True
    p.font.color.rgb = WHITE

    # Bottom Footer
    ft = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(7.14), Inches(13.333), Inches(0.36))
    ft.fill.solid(); ft.fill.fore_color.rgb = RGBColor(241, 245, 249)
    ft.line.fill.background()
    tb_f = slide.shapes.add_textbox(Inches(0.5), Inches(7.18), Inches(9.5), Inches(0.26))
    pf = tb_f.text_frame.paragraphs[0]
    pf.text = "Sanjivani University, Kopargaon  •  Dr. Kiran N. Wakchaure (AY 2026–27)  •  KineLab Digital Textbook"
    pf.font.name = "Calibri"; pf.font.size = Pt(9.5); pf.font.color.rgb = MUTED

    tb_pg = slide.shapes.add_textbox(Inches(11.6), Inches(7.18), Inches(1.25), Inches(0.26))
    pp = tb_pg.text_frame.paragraphs[0]
    pp.alignment = PP_ALIGN.RIGHT
    pp.text = f"Slide {slide_num} / {total_slides}"
    pp.font.name = "Calibri"; pp.font.size = Pt(9.5); pp.font.bold = True; pp.font.color.rgb = NAVY
    return slide


def add_card(slide, x, y, w, h, title=None, bullets=None, fill=WHITE, border=BORDER_GRAY, accent=NAVY, body_size=13):
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    card.adjustments[0] = 0.02
    card.fill.solid(); card.fill.fore_color.rgb = fill
    card.line.color.rgb = border; card.line.width = Pt(1.0)

    tf = slide.shapes.add_textbox(Inches(x + 0.16), Inches(y + 0.12), Inches(w - 0.32), Inches(h - 0.22)).text_frame
    tf.word_wrap = True
    tf.vertical_anchor = MSO_ANCHOR.TOP
    first = True
    if title:
        p = tf.paragraphs[0]
        p.text = title
        p.font.name = "Calibri"; p.font.size = Pt(14.5); p.font.bold = True; p.font.color.rgb = accent
        p.space_after = Pt(5)
        first = False
    if bullets:
        for b in bullets:
            p = tf.paragraphs[0] if first else tf.add_paragraph()
            first = False
            p.text = f"•  {b}" if not b.startswith("⇒") and not b.startswith("Eq") else b
            p.font.name = "Calibri"; p.font.size = Pt(body_size); p.font.color.rgb = INK
            p.space_after = Pt(4.5)
    return card


def add_eq_bar(slide, x, y, w, h, eq_text, fill=SOFT_BLUE, border=SKY):
    box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    box.adjustments[0] = 0.06
    box.fill.solid(); box.fill.fore_color.rgb = fill
    box.line.color.rgb = border; box.line.width = Pt(1.4)
    tf = box.text_frame; tf.word_wrap = True; tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    p.text = eq_text
    p.font.name = "Consolas"; p.font.size = Pt(13); p.font.bold = True; p.font.color.rgb = NAVY


def add_table(slide, x, y, w, h, headers, rows, font_size=11):
    t_shape = slide.shapes.add_table(len(rows) + 1, len(headers), Inches(x), Inches(y), Inches(w), Inches(h))
    tbl = t_shape.table
    for c_idx, h_txt in enumerate(headers):
        cell = tbl.cell(0, c_idx)
        cell.fill.solid(); cell.fill.fore_color.rgb = NAVY
        cell.vertical_anchor = MSO_ANCHOR.MIDDLE
        p = cell.text_frame.paragraphs[0]
        p.text = h_txt; p.font.name = "Calibri"; p.font.size = Pt(font_size); p.font.bold = True; p.font.color.rgb = WHITE
    for r_idx, row in enumerate(rows, 1):
        bg_c = WHITE if r_idx % 2 == 1 else RGBColor(241, 245, 249)
        for c_idx, val in enumerate(row):
            cell = tbl.cell(r_idx, c_idx)
            cell.fill.solid(); cell.fill.fore_color.rgb = bg_c
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            p = cell.text_frame.paragraphs[0]
            p.text = str(val); p.font.name = "Calibri"; p.font.size = Pt(font_size - 0.5); p.font.color.rgb = INK
            if c_idx == 0:
                p.font.bold = True; p.font.color.rgb = NAVY
    return t_shape


def build_deck():
    figs = make_figs()
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    TOTAL = 32

    # --- SLIDE 1: Cover ---
    s1 = prs.slides.add_slide(prs.slide_layouts[6])
    s1.background.fill.solid(); s1.background.fill.fore_color.rgb = NAVY
    band = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(5.75), Inches(13.333), Inches(1.75))
    band.fill.solid(); band.fill.fore_color.rgb = RGBColor(10, 52, 92); band.line.fill.background()
    accent = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.1), Inches(0.14), Inches(4.1))
    accent.fill.solid(); accent.fill.fore_color.rgb = AMBER; accent.line.fill.background()

    if os.path.exists(LOGO_PATH):
        s1.shapes.add_picture(LOGO_PATH, Inches(10.8), Inches(0.7), width=Inches(1.8))

    tb = s1.shapes.add_textbox(Inches(1.2), Inches(1.15), Inches(9.2), Inches(4.2))
    tf = tb.text_frame; tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "SANJIVANI UNIVERSITY, KOPARGAON  •  SCHOOL OF ENGINEERING & TECHNOLOGY"
    p.font.name = "Calibri"; p.font.size = Pt(13); p.font.bold = True; p.font.color.rgb = RGBColor(253, 224, 71)
    p2 = tf.add_paragraph(); p2.text = "MEPC203: Kinematics of Machines"; p2.space_before = Pt(12)
    p2.font.name = "Calibri"; p2.font.size = Pt(38); p2.font.bold = True; p2.font.color.rgb = WHITE
    p3 = tf.add_paragraph(); p3.text = "Unit I: Fundamentals of Kinematics & Mechanisms"; p3.space_before = Pt(8)
    p3.font.name = "Calibri"; p3.font.size = Pt(26); p3.font.bold = True; p3.font.color.rgb = RGBColor(125, 211, 252)
    p4 = tf.add_paragraph(); p4.space_before = Pt(18)
    p4.text = "Aligned 11-Session Lecture Presentation  •  Synthesizing unit_1_final.pptx & IIT KGP NPTEL (CO1)"
    p4.font.name = "Calibri"; p4.font.size = Pt(15); p4.font.color.rgb = RGBColor(226, 232, 240)

    tb_bot = s1.shapes.add_textbox(Inches(0.8), Inches(5.95), Inches(11.6), Inches(1.2))
    tfb = tb_bot.text_frame; tfb.word_wrap = True
    pb = tfb.paragraphs[0]
    pb.text = "Course Developed By: Dr. Kiran N. Wakchaure   |   Department of Mechanical Engineering   |   B.Tech. Pattern 2026 (AY 2026–27)"
    pb.font.name = "Calibri"; pb.font.size = Pt(14); pb.font.bold = True; pb.font.color.rgb = WHITE
    pb2 = tfb.add_paragraph(); pb2.space_before = Pt(6)
    pb2.text = "Interactive Simulations, Worked Examples & Notes Live at:  https://wakchaurekiran.github.io/kinematics-of-machines/  (KineLab OER)"
    pb2.font.name = "Calibri"; pb2.font.size = Pt(12.5); pb2.font.color.rgb = RGBColor(186, 230, 253)

    # --- SLIDE 2: 11-Session Unit I Roadmap ---
    s2 = new_slide(prs, "Syllabus Alignment", "Unit I Teaching Plan: 11 Systematic Academic Sessions (CO1)", 2, TOTAL)
    sess_rows = [[f"Session {s['sessionNumber']}", s["title"], f"Quiz {s['quizTag']}", ", ".join(s["simKeys"][:2])] for s in DATA["UNIT1_SESSIONS_11"]]
    add_table(s2, 0.5, 1.1, 12.33, 5.8, ["Session", "Lecture Topic", "Assessment", "KineLab Simulators"], sess_rows, font_size=10.5)

    # --- SLIDE 3: Why Study Kinematics? ---
    s3 = new_slide(prs, "Motivation", "Why Should an Engineer Study Kinematics of Machines?", 3, TOTAL)
    dom_rows = [[d["domain"], d["applications"], d["kinematicPrinciple"]] for d in DATA["WHY_STUDY_DOMAINS"][:7]]
    add_table(s3, 0.5, 1.1, 7.6, 5.8, ["Engineering Domain", "Applications", "Core Kinematic Principle"], dom_rows, font_size=10.5)
    add_card(s3, 8.3, 1.1, 4.5, 5.8, "Six Guiding Engineering Questions", [
        q["question"] for q in DATA["CURIOSITY_QUESTIONS"]
    ], fill=SOFT_AMBER, border=AMBER, accent=RGBColor(146, 64, 14), body_size=11.5)

    # --- SLIDE 4: Session 1 - Theory of Machines ---
    s4 = new_slide(prs, "Session 1: Introduction", "Theory of Machines: Kinematics vs. Kinetics & Virtual Work", 4, TOTAL)
    s4.shapes.add_picture(figs["tom_tree"], Inches(0.5), Inches(1.15), width=Inches(6.2))
    add_card(s4, 6.95, 1.15, 5.88, 5.75, "Core Distinctions (NPTEL Lec 1 & Myszka Ch. 1)", [
        "Theory of Machines studies relative motion between machine bodies and transmitted forces [9, Slide 3].",
        "Kinematics: Pure geometry of motion (position, velocity, acceleration, singularities) without mass or forces.",
        "Kinetics: Dynamic forces arising from accelerated masses (ma, Iα).",
        "Quasi-Static Equilibrium: At moderate speeds, virtual work equates input torque to output resistance directly through velocity ratio [1, Lec 1 pp. 5–7].",
        "Design Order: Always verify kinematic motion & closure BEFORE material sizing and stress analysis [9, Slide 10]."
    ], body_size=13)

    # --- SLIDE 5: Session 1 - Machine vs Mechanism vs Structure ---
    s5 = new_slide(prs, "Session 1: Introduction", "Machine vs. Mechanism vs. Structure (And Planar Motion)", 5, TOTAL)
    add_table(s5, 0.5, 1.15, 12.33, 3.0,
              ["System", "Mobility M", "Primary Engineering Function", "Classic Examples"],
              [
                  ["Mechanism", "M ≥ 1", "Transforms constrained motion with minimal power focus", "Watch escapement, slider-crank indicator, pantograph"],
                  ["Machine", "M ≥ 1", "Mechanism(s) modifying mechanical energy to do work", "IC engine, forging toggle press, lathe headstock"],
                  ["Structure", "M ≤ 0", "Supports external loads rigidly without internal motion", "Bridge roof truss, welded machine frame"],
              ], font_size=12)
    add_card(s5, 0.5, 4.4, 5.95, 2.5, "Key Principle [9, Slide 9]", [
        "\"Though all machines are mechanisms, all mechanisms are not machines.\"",
        "Planar Mechanism: All link points move in planes parallel to a single reference plane (λ = 3).",
        "Spatial Mechanism: Points traverse general 3D curves (λ = 6)."
    ], fill=SOFT_BLUE, border=SKY, accent=NAVY, body_size=12.5)
    add_card(s5, 6.65, 4.4, 6.18, 2.5, "Three Kinematic Subspaces", [
        "Planar (λ = 3): X, Y translation + Z-axis rotation.",
        "Spherical (λ = 3): Rotations around 3 intersecting axes at O (e.g. Hooke joint).",
        "Spatial (λ = 6): Full SE(3) translation & 3D orientation (6R robots)."
    ], fill=SOFT_GREEN, border=EMERALD, accent=EMERALD, body_size=12.5)

    # --- SLIDE 6: Session 2 - Kinematics in Engineering Applications ---
    s6 = new_slide(prs, "Session 2: Engineering Applications", "From Industrial Hardware to Kinematic Skeleton Models", 6, TOTAL)
    s6.shapes.add_picture(figs["apps"], Inches(0.5), Inches(1.15), width=Inches(7.1))
    add_card(s6, 7.8, 1.15, 5.0, 5.75, "Abstraction Rules [1, Lec 1 & Lec 3]", [
        "Fuse bolted housings into a single Ground Link (Link 1).",
        "CRITICAL: One hydraulic cylinder = 2 Rigid Links (Barrel + Piston Rod) joined by 1 Prismatic (P) pair!",
        "Excavator: Serial 3-link arm + closed bucket 4-bar + 3 P-cylinders ⇒ M = 3 DOF.",
        "Aircraft Nose Gear: Folded 6-bar snaps 1.5° past dead-centre into positive structural lock.",
        "Hood Hinge: Multi-link 4-bar clears windshield while lifting steeply [9, Slide 40]."
    ], body_size=12.5)

    # --- SLIDE 7: Session 3 - Kinematic Links & Orders ---
    s7 = new_slide(prs, "Session 3: Links & Chains", "Kinematic Links: Resistance Classification & Node Order", 7, TOTAL)
    s7.shapes.add_picture(figs["links"], Inches(0.5), Inches(1.15), width=Inches(6.3))
    add_card(s7, 7.0, 1.15, 5.83, 2.75, "Resistance Behavior [9, Slides 11–14]", [
        "Rigid Link: Negligible deformation (connecting rod, crank, frame).",
        "Flexible Link: Partial deformation (belts, chains, springs, compliant flexures).",
        "Fluid Link: Transmits power solely in compression (hydraulic oil column)."
    ], body_size=12.5)
    add_card(s7, 7.0, 4.1, 5.83, 2.8, "Coincident (Multiple) Pin Rule [4], [9]", [
        "When k rigid links share ONE hinge axis, it acts as j_eq = k − 1 ordinary binary lower pairs.",
        "Ternary pin (k = 3) ⇒ j_eq = 2 pairs.",
        "Quaternary pin (k = 4) ⇒ j_eq = 3 pairs."
    ], fill=SOFT_AMBER, border=AMBER, accent=RGBColor(146, 64, 14), body_size=12.5)

    # --- SLIDE 8: Session 3 - Kinematic Pairs (Lower vs Higher) ---
    s8 = new_slide(prs, "Session 3: Kinematic Pairs", "Lower Pairs (6 Surface Contact Types) vs. Higher Pairs", 8, TOTAL)
    add_table(s8, 0.5, 1.1, 12.33, 4.65,
              ["Pair Name & Type", "Nature of Contact", "Permitted Motion", "DOF (f_i)", "Constraints Removed (Planar / Spatial)"],
              [
                  ["Revolute / Turning (R) — Lower", "Surface contact", "1 Rotation around pin axis", "1 (j₁)", "2 in 2D  /  5 in 3D"],
                  ["Prismatic / Sliding (P) — Lower", "Surface contact", "1 Linear translation", "1 (j₁)", "2 in 2D  /  5 in 3D [Fixed 'Siding' typo]"],
                  ["Helical / Screw (H) — Lower", "Surface thread contact", "Coupled 1-DOF rotation+shift", "1 (j₁)", "Spatial only: 5 constraints"],
                  ["Cylindrical (C) — Lower", "Surface contact", "Independent slide + rotation", "2 (j₂)", "Spatial: 4 constraints"],
                  ["Spherical / Globular (S) — Lower", "Ball-in-socket surface", "3 Orthogonal rotations", "3 (j₃)", "Spatial: 3 constraints"],
                  ["Planar / Flat (E) — Lower", "Flat plane contact", "2 Translations + 1 normal rot", "3 (j₃)", "Spatial: 3 constraints"],
                  ["Higher Pair (Cam, Gear teeth)", "Point or line contact", "Combined rolling + sliding", "2 (j₂ in 2D)", "1 in 2D  /  4 in 3D"],
              ], font_size=11)
    add_eq_bar(s8, 0.5, 5.95, 12.33, 0.9, "Academic Note (CORR-01): Always classify pin joints as 'Kinematic Pairs' and sliding tracks as 'Prismatic Pairs' (1 DOF).")

    # --- SLIDE 9: Session 3 - Constrained Motion & Closure ---
    s9 = new_slide(prs, "Session 3: Constraints & Closure", "Form/Force Closure & Types of Constrained Motion", 9, TOTAL)
    add_card(s9, 0.5, 1.15, 5.95, 2.75, "Nature of Constraint [1, Lec 2; 9, Slide 29]", [
        "Form-Closed (Self-Closed) Pair: Geometric encapsulation preserves contact regardless of load (pin in hole, desmodromic groove).",
        "Force-Closed (Unclosed) Pair: External spring, gravity, or fluid keeps surfaces touching (cam + flat follower)."
    ], fill=SOFT_BLUE, border=SKY, body_size=12.5)
    add_card(s9, 6.75, 1.15, 6.08, 2.75, "1. Completely Constrained Motion", [
        "Motion strictly limited to ONE definite path irrespective of external force direction.",
        "Examples: Square bar sliding in square collar; collared circular shaft in journal bearing [9, Slide 30]."
    ], body_size=12.5)
    add_card(s9, 0.5, 4.15, 5.95, 2.75, "2. Incompletely Constrained Motion", [
        "Relative motion occurs in TWO or more independent directions; changing load vector shifts motion.",
        "Example: Uncollared round shaft inside round hole (rotates AND slides axially = 2 DOF)."
    ], body_size=12.5)
    add_card(s9, 6.75, 4.15, 6.08, 2.75, "3. Successfully Constrained Motion", [
        "Unconstrained geometry turned 1-DOF by external load or spring force.",
        "Examples: Vertical footstep bearing under rotor weight; spring-loaded IC engine poppet valve [9, Slide 31]."
    ], fill=SOFT_GREEN, border=EMERALD, accent=EMERALD, body_size=12.5)

    # --- SLIDE 10: Session 3 - Kinematic Chains & Empirical Check ---
    s10 = new_slide(prs, "Session 3: Kinematic Chains", "Chain Topologies & Scope of Empirical Chain Formulae", 10, TOTAL)
    add_card(s10, 0.5, 1.15, 5.95, 4.4, "Kinematic Chain Definitions [9, Slides 32–36]", [
        "Closed Chain: Every link forms part of at least two pairs creating closed loop(s).",
        "Open Chain: Terminal end link joins only one prior link (serial 6R robotic arm).",
        "Hybrid Chain: Serial arm driven by closed actuator triangle (excavator, Exechon PKM).",
        "Locked Chain (Structure): L.H.S > R.H.S in empirical binary formula ⇒ triangle truss (L=3, P=3, J=3).",
        "Constrained Chain (Mechanism): L=4, P=4, J=4 ⇒ Four-bar or Slider-crank (M = 1)."
    ], body_size=12.5)
    add_card(s10, 6.75, 1.15, 6.08, 4.4, "Derivation & Scope Correction (CORR-02)", [
        "From Planar Kutzbach with j₂ = 0 and target M = 1:",
        "3(L − 1) − 2J = 1  ⇒  2J = 3L − 4  ⇒  J = (3/2)L − 2",
        "Eliminating J=P in single-loop binary lower-pair chains yields L = 2P − 4.",
        "Valid ONLY when every joint is a 1-DOF lower pair (j₂ = 0) targeting single-DOF constrained mechanisms.",
        "Corollary: Because J must be an integer, single-DOF planar pin linkages have an EVEN link count (L = 4, 6, 8, ...)."
    ], fill=SOFT_AMBER, border=AMBER, accent=RGBColor(146, 64, 14), body_size=12.5)
    add_eq_bar(s10, 0.5, 5.8, 12.33, 1.05, "J = (3/2) L − 2    |    L = 2P − 4    (Strictly Valid for Binary 1-DOF Planar Chains with M = 1, j₂ = 0)")

    # --- SLIDE 11: Session 4 - Planar & Spatial Mobility ---
    s11 = new_slide(prs, "Session 4: Degrees of Freedom", "Grübler / Kutzbach Planar & Spatial Mobility Equations", 11, TOTAL)
    add_eq_bar(s11, 0.5, 1.1, 6.0, 1.1, "Planar (λ = 3):   M = 3(n − 1) − 2j₁ − j₂ − F_r")
    add_eq_bar(s11, 6.83, 1.1, 6.0, 1.1, "Spatial (λ = 6):   M = 6(n − 1 − J) + Σ f_i  − F_r")
    add_card(s11, 0.5, 2.45, 6.0, 4.45, "Variable Definitions & Idle DOF", [
        "n: Total number of rigid links (including ONE single Ground Link n₁).",
        "j₁: Equivalent 1-DOF lower pairs (binary R/P plus k − 1 per multiple pin).",
        "j₂: 2-DOF higher pairs (cam contact, gear mesh without slip lock).",
        "F_r: Redundant/idle freedom (e.g., cam roller spinning on its own pin, or axial spin of S–S floating rod).",
        "M = 1: Constrained 1-input mechanism; M = 0: Determinate truss; M > 1: Multi-DOF manipulator."
    ], body_size=12.5)
    add_card(s11, 6.83, 2.45, 6.0, 4.45, "Worked Mobility Examples", [
        "Ex 1 (Cam + Roller Follower): n=4, j₁=3 pins, j₂=1 cam ⇒ M_raw = 3(3) − 6 − 1 = 2; subtract F_r = 1 idle roller spin ⇒ M_eff = 1 DOF [4].",
        "Ex 2 (6-Bar + 1 Ternary Pin): n=6, 5 binary + 1 ternary(k=3 ⇒ 2) = 7 ⇒ M = 3(5) − 14 = 1 DOF [9, Slide 50].",
        "Ex 3 (Slide 52a Overconstrained Frame): n=4, j₁=5 ⇒ M_formula = 9 − 10 = −1 (CORR-03: Statically indeterminate truss F_act = 0, NOT negative motion!)."
    ], fill=SOFT_GREEN, border=EMERALD, accent=EMERALD, body_size=12)

    # --- SLIDE 12: Session 4 - Classical Mobility Paradoxes ---
    s12 = new_slide(prs, "Session 4: Mobility Exceptions", "Limitations of Kutzbach Equations (NPTEL Lecture 6)", 12, TOTAL)
    s12.shapes.add_picture(figs["paradoxes"], Inches(0.5), Inches(1.1), width=Inches(6.8))
    add_card(s12, 7.5, 1.1, 5.33, 5.8, "Why Formula Failures Happen [1, Lec 6]", [
        "Kutzbach assumes all joint constraint equations are linearly independent.",
        "1. Special Dimensions: Equal parallel cranks make the extra crank duplicate identical path geometry (F_actual = 1).",
        "2. Special Geometry: Pure-rolling tangent discs impose dependent velocity ratios.",
        "3. Special Connectivity (3P Wedge Loop): Zero rotation across all 3 prismatic pairs makes 2 Z-rotation constraints redundant ⇒ 1 linear DOF!",
        "4. Spatial 4R Intersection (Hooke Joint): All 4 axes pass through sphere center O (λ = 3 subspace) ⇒ M_sph = 3(3) − 8 = +1 vs. 6D formula −2!"
    ], fill=SOFT_AMBER, border=AMBER, accent=RGBColor(146, 64, 14), body_size=12)

    # --- SLIDE 13: Session 4 - Dead Centres & Singularities ---
    s13 = new_slide(prs, "Session 4: Singularities", "Dead-Centre Positions & Instantaneous Gain in Mobility", 13, TOTAL)
    add_card(s13, 0.5, 1.15, 6.0, 5.75, "Physical Meaning of Dead-Centres [1, Lec 6 pp. 25–35]", [
        "When driver and coupler align collinearly (0° or 180°), forward push along coupler passes directly through the output rocker pivot.",
        "Forward Motion Stops: Input motor/slider can still nudge infinitesimally? Wait—at slider dead centre (θ₂ = 0°, 180°), pushing on piston FAILS to rotate crank!",
        "At 4-Bar Toggle Alignment (θ₃ − θ₄ = 0° or 180°): Velocity Jacobian drops rank (det J = L₃ L₄ sin(θ₃−θ₄) = 0); flywheel inertia must carry mechanism safely through collinearity.",
        "Engineering Exploitation: Vise-Grip pliers & nose landing gear lock intentionally at toggle dead centres!"
    ], body_size=13)
    add_card(s13, 6.8, 1.15, 6.03, 5.75, "Singularity Summary: Analysis vs. Design", [
        "Avoid Inside Operating Cycle: Use flywheels on steam/IC single-cylinder engines or keep 4-bar γ strictly inside [45°, 135°].",
        "Exploit At End-of-Stroke: Stamping presses, stone crushers, and aircraft down-locks intentionally enter toggle near dead centre.",
        "Verify Live: Inspect 'Dead-centre singularity' warnings in KineLab Sim 1.2 (Four-Bar) and Sim 1.4 (Slider-Crank)."
    ], fill=SOFT_BLUE, border=SKY, accent=NAVY, body_size=13)

    # --- SLIDE 14: Session 5 - Four-Bar Loop & Closure Guard ---
    s14 = new_slide(prs, "Session 5: Four-Bar Mechanisms", "Closed-Loop Geometry & Mandatory Assembly Feasibility Test", 14, TOTAL)
    add_eq_bar(s14, 0.5, 1.15, 12.33, 1.0, "Mandatory Step 1 (Closure):  l < s + p + q     |     Mandatory Step 2 (Grashof):  s + l ≤ p + q")
    add_card(s14, 0.5, 2.4, 6.0, 4.5, "Why Assembly Closure Precedes Grashof (CORR-04)", [
        "Original Slide 59 showed only strict Grashof (s + l < p + q) without assembly guard.",
        "Counterexample: Links [10, 20, 30, 80] CANNOT even connect ends because longest 80 > 10 + 20 + 30 = 60!",
        "Strict Closure: Longest link l must be strictly less than sum of remaining three links (l < s+p+q).",
        "If l = s+p+q, links lie locked straight at 0° with zero mobility."
    ], fill=SOFT_AMBER, border=AMBER, accent=RGBColor(146, 64, 14), body_size=12.5)
    add_card(s14, 6.8, 2.4, 6.03, 4.5, "Vector Loop & Two Assembly Modes [1, Lec 7]", [
        "Vector Loop: L₂ e^(iθ₂) + L₃ e^(iθ₃) = L₁ + L₄ e^(iθ₄).",
        "For any reachable crank angle θ₂, diagonal S = |AO₄| forms triangle ABO₄ with two mirror branches (+1 Open and −1 Crossed).",
        "In strict Grashof Crank-Rocker, rocker NEVER crosses ground line O₂O₄, keeping Open vs. Crossed modes strictly separated across all 360°!"
    ], body_size=12.5)

    # --- SLIDE 15: Session 5 - Grashof Table ---
    s15 = new_slide(prs, "Session 5: Grashof Inversions", "Grashof Classification & Four Kinematic Inversions", 15, TOTAL)
    add_table(s15, 0.5, 1.1, 12.33, 5.8,
              ["Condition", "Fixed Ground Link", "Mechanism Inversion", "Rotational Behavior & Applications"],
              [
                  ["s + l < p + q (Strict Grashof)", "Link adjacent to shortest (s)", "Crank–Rocker", "Crank s turns 360°; output oscillates (Windshield wiper, pump jack)"],
                  ["s + l < p + q (Strict Grashof)", "Shortest link (s) fixed", "Double–Crank (Drag-Link)", "Both grounded links rotate 360° continuously (Coupled quick-return driver)"],
                  ["s + l < p + q (Strict Grashof)", "Link opposite shortest (s)", "Grashof Double–Rocker", "Coupler s spins 360° continuously; both grounded arms oscillate (Watt beam)"],
                  ["s + l = p + q (Change-Point)", "Any link fixed", "Change-Point Mechanism", "Links align collinearly twice/cycle; switches Open↔Crossed unless guided (Locomotive parallel driver)"],
                  ["s + l > p + q (Non-Grashof)", "Any link fixed", "Non-Grashof Triple–Rocker", "NO link completes 360°; 1 continuous mode lets rockers cross frame line (Hood hinge, prosthetics)"],
              ], font_size=11.5)

    # --- SLIDE 16: Session 5 - Transmission Angle & 3R1P Offset ---
    s16 = new_slide(prs, "Session 5: Performance & 3R1P", "Transmission Angle γ(θ₂) & Offset Slider-Crank Grashof", 16, TOTAL)
    s16.shapes.add_picture(figs["fourbar_gamma"], Inches(0.5), Inches(1.15), width=Inches(7.35))
    add_card(s16, 8.05, 1.15, 4.78, 3.3, "Transmission Angle Design Band", [
        "cos γ = (L₃² + L₄² − S²) / (2 L₃ L₄).",
        "Extremes γ_min and γ_max ALWAYS occur when crank aligns with ground (θ₂ = 0°, 180°).",
        "Industrial Target: 45° ≤ γ ≤ 135° (optimum 90°). Below 40°, friction causes binding."
    ], body_size=12)
    add_card(s16, 8.05, 4.6, 4.78, 2.3, "Offset Slider-Crank (3R1P) Grashof [1, Lec 9]", [
        "Full 360° crank rotation occurs iff:",
        "r_crank + |e_offset| ≤ l_conrod",
        "Equality r + |e| = l hits collinear change-point."
    ], fill=SOFT_GREEN, border=EMERALD, accent=EMERALD, body_size=12)

    # --- SLIDE 17: Session 5 - Worked Example (NPTEL Lec 9 Ex 1 & Transmission) ---
    s17 = new_slide(prs, "Session 5: Worked Problems", "Solved Examples: 4-Bar γ Extremes & NPTEL Lec 9 Range", 17, TOTAL)
    add_card(s17, 0.5, 1.15, 6.0, 5.75, "Ex A: Transmission Angle Extremes (Sim 1.17)", [
        "Given: L₁=140, L₂=50, L₃=125, L₄=95 mm (50+140 < 125+95 ⇒ Crank-Rocker).",
        "At θ₂ = 0° (S_min = 140 − 50 = 90 mm):",
        "cos γ_min = (125² + 95² − 90²) / (2·125·95) = 16550 / 23750 = 0.6968",
        "⇒ γ_min = 45.83° (≥ 45° PASS!)",
        "At θ₂ = 180° (S_max = 140 + 50 = 190 mm):",
        "cos γ_max = (125² + 95² − 190²) / 23750 = −0.4821 ⇒ γ_max = 118.82° (≤ 135° PASS!)."
    ], fill=WHITE, border=NAVY, accent=NAVY, body_size=12)
    add_card(s17, 6.8, 1.15, 6.03, 5.75, "Ex B: NPTEL Lec 9 Ex. 1 (Links 20, 40, 35, s cm)", [
        "Find variable link s > 0 cm yielding Grashof 360° crank motion:",
        "1. If s < 20 (s shortest): s + 40 ≤ 20 + 35 = 55 ⇒ 0 < s ≤ 15 cm.",
        "   (Fixes s ⇒ Double-Crank; fixes adjacent ⇒ Crank-Rocker).",
        "2. If 20 ≤ s ≤ 40 (20 shortest, 40 longest): 20 + 40 ≤ 35 + s ⇒ 25 ≤ s ≤ 40 cm.",
        "3. If s > 40 (s longest): 20 + s ≤ 40 + 35 = 75 ⇒ 40 < s ≤ 55 cm.",
        "⇒ Combined Grashof Windows: (0, 15] cm  ∪  [25, 55] cm."
    ], fill=SOFT_BLUE, border=SKY, accent=NAVY, body_size=12)

    # --- SLIDE 18: Session 6 - Single Slider-Crank & 4 Inversions ---
    s18 = new_slide(prs, "Session 6: Single Slider-Crank", "Single Slider-Crank Chain (3R1P) & All Four Inversions", 18, TOTAL)
    add_table(s18, 0.5, 1.15, 12.33, 4.4,
              ["Inversion #", "Fixed Link", "Resulting Industrial Mechanisms", "Motion Transformation"],
              [
                  ["Inversion 1", "Link 1 (Cylinder Frame)", "Reciprocating IC Engine, Air Compressor", "Rotary crank ↔ Linear piston stroke (offset e yields mild Q > 1)"],
                  ["Inversion 2", "Link 2 (Crank fixed)", "Whitworth Quick-Return Machine; Gnome Rotary Aircraft Engine", "Both driving link & slotted lever turn 360° (Drag-link QR)"],
                  ["Inversion 3", "Link 3 (Connecting Rod fixed)", "Crank & Slotted Lever Quick-Return Shaper; Oscillating Cylinder Engine", "Driving crank turns 360° while slotted bar oscillates cleanly"],
                  ["Inversion 4", "Link 4 (Piston/Slider fixed)", "Pendulum Pump / Bull Engine", "Cylinder body oscillates back-and-forth around anchored piston"],
              ], font_size=11.5)
    add_eq_bar(s18, 0.5, 5.8, 12.33, 1.0, "In-Line vs. Offset Stroke:   S_inline = 2r     |     S_offset = sqrt((l + r)² − e²) − sqrt((l − r)² − e²)")

    # --- SLIDE 19: Session 6 - Quick-Return Geometry ---
    s19 = new_slide(prs, "Session 6: Quick-Return Drives", "Crank & Slotted Lever (r < d) vs. Whitworth (r > d)", 19, TOTAL)
    s19.shapes.add_picture(figs["quickreturn"], Inches(0.5), Inches(1.15), width=Inches(7.0))
    add_card(s19, 7.75, 1.15, 5.08, 5.75, "Exact Quick-Return Rules [4], [9]", [
        "Crank & Slotted Lever (d > r): Extreme tangencies occur when crank ⊥ slotted lever ⇒ cos(β/2) = r / d.",
        "   Stroke S = 2 · L_arm · (r / d).",
        "Whitworth Drag-Link (r > d): Extreme crossings align arm horizontally ⇒ cos(β/2) = d / r.",
        "   Effective Ram Stroke S = 2 r_p.",
        "Time Ratio Q = t_cut / t_ret = α / β = (360° − β) / β.",
        "CORR-05 Guard: Ensure pin radius r_p < connecting rod l_c so ram clears vertical ±90° without locking!"
    ], body_size=12)

    # --- SLIDE 20: Session 6 - PPTX Slides 78, 80 & 81 Solved ---
    s20 = new_slide(prs, "Session 6: Quick-Return Numericals", "Verified Solutions: Faculty PPTX Slides 78, 80 & 81", 20, TOTAL)
    add_card(s20, 0.5, 1.15, 4.0, 5.75, "Slide 78: Whitworth (Corrected)", [
        "Given: Fixed d = 50 mm, crank r = 75 mm, arm stroke radius r_p = 75 mm (150 mm sweep), rod l_c = 135 mm.",
        "cos(β/2) = 50 / 75 = 0.6667",
        "⇒ β/2 = 48.19° ⇒ β = 96.38°",
        "α = 360° − 96.38° = 263.62°",
        "⇒ Q = 263.62 / 96.38 = 2.735",
        "Stroke = 2 × 75 = 150 mm (no lock since 75 < 135)."
    ], body_size=11.5)
    add_card(s20, 4.7, 1.15, 4.0, 5.75, "Slide 80: Shaper Mechanism", [
        "Given: Crank-and-slotted lever fixed centre distance d = 300 mm, crank radius r = 120 mm.",
        "Since r < d, cos(β/2) = r / d:",
        "cos(β/2) = 120 / 300 = 0.400",
        "⇒ β/2 = 66.42° ⇒ β = 132.84°",
        "α = 360° − 132.84° = 227.16°",
        "⇒ Time Ratio Q = 227.16 / 132.84 = 1.710."
    ], fill=SOFT_BLUE, border=SKY, body_size=11.5)
    add_card(s20, 8.9, 1.15, 3.93, 5.75, "Slide 81: Synthesis for Q = 1.7", [
        "Given: Crank BC = 30 mm, Q = 1.70, Ram Stroke S = 120 mm.",
        "α + β = 360° and α = 1.7β ⇒ 2.7β = 360° ⇒ β = 133.33° (β/2 = 66.67°).",
        "AC = r / cos(66.67°) = 30 / 0.3961 = 75.74 mm.",
        "AP = (S · AC) / (2 · BC) = (120 × 75.74) / 60 = 151.48 mm."
    ], fill=SOFT_GREEN, border=EMERALD, accent=EMERALD, body_size=11.5)

    # --- SLIDE 21: Session 7 - Double Slider-Crank Inversions ---
    s21 = new_slide(prs, "Session 7: Double Slider-Crank", "2R2P Chain Inversions: Trammel, Scotch Yoke & Oldham", 21, TOTAL)
    s21.shapes.add_picture(figs["doubleslider"], Inches(0.5), Inches(1.15), width=Inches(12.33))
    add_card(s21, 0.5, 4.95, 3.95, 1.95, "1. Slotted Frame Fixed", [
        "Elliptical Trammel: Any point P off midpoint traces (x/a)² + (y/b)² = 1; midpoint traces a circle."
    ], body_size=11.5)
    add_card(s21, 4.7, 4.95, 3.95, 1.95, "2. Either Slider Fixed", [
        "Scotch Yoke: Distortion-free sinusoidal SHM (x = r cos θ, zero 2nd harmonic conrod error)."
    ], body_size=11.5)
    add_card(s21, 8.9, 4.95, 3.93, 1.95, "3. Coupler Fixed", [
        "Oldham Coupling: Connects parallel offset shafts at 1:1 constant velocity ratio ω₂ = ω₁ [9, Slide 90]."
    ], fill=SOFT_BLUE, border=SKY, body_size=11.5)

    # --- SLIDE 22: Session 7 - Worked Numerical ---
    s22 = new_slide(prs, "Session 7: 2R2P Numerical", "Solved Problems: Elliptical Trammel & Oldham Coupling", 22, TOTAL)
    add_card(s22, 0.5, 1.15, 6.0, 5.75, "Problem A: Elliptical Trammel Design (Sim 1.11)", [
        "Statement: A 120 mm trammel bar AB slides inside orthogonal tracks. Find tracer clamp distances a = BP and b = AP to cut a 170 mm × 70 mm ellipse.",
        "Solution:",
        "Semi-major axis a = 170 / 2 = 85 mm (from vertical slider B).",
        "Semi-minor axis b = 70 / 2 = 35 mm (from horizontal slider A).",
        "Check: a + b = 85 + 35 = 120 mm = L.",
        "Midpoint check (a = b = 60 mm) yields exact circle x² + y² = 60²."
    ], body_size=12.5)
    add_card(s22, 6.8, 1.15, 6.03, 5.75, "Problem B: Oldham Shaft Speed & Slide (Sim 1.12)", [
        "Statement: Two parallel shafts offset by e = 18 mm rotate at 600 RPM via an Oldham coupling. Find central disc orbit speed and max groove sliding velocity.",
        "Solution:",
        "Shaft speed ω = 2π(600)/60 = 62.83 rad/s.",
        "Thales theorem: ∠O₁CO₂ = 90° ⇒ Disc center C orbits midpoint at radius r = e/2 = 9 mm with angular speed 2ω = 1200 RPM.",
        "Max groove sliding velocity: v_max = e · ω = 0.018 × 62.83 = 1.131 m/s."
    ], fill=SOFT_GREEN, border=EMERALD, accent=EMERALD, body_size=12.5)

    # --- SLIDE 23: Session 8 - Straight-Line & Pantograph ---
    s23 = new_slide(prs, "Session 8: Special Mechanisms", "Exact vs. Approximate Straight-Line Linkages & Pantograph", 23, TOTAL)
    add_table(s23, 0.5, 1.15, 12.33, 4.45,
              ["Mechanism", "Exact vs. Approx", "Topology", "Engineering Principle & Application"],
              [
                  ["Peaucellier–Lipkin Inversor", "Exact straight line", "8 links, 10 R-pins", "Geometric inversion OA × OB = const turns crank arc into exact straight vertical path"],
                  ["Scott Russell Linkage", "Exact straight line", "3 moving bars (RRP)", "Isosceles right triangle (OA = AB = BP) keeps P purely vertical when A slides horizontally"],
                  ["Watt's 4-Bar Linkage", "Approximate", "4-bar RRRR", "Symmetric coupler midpoint traces nearly straight central segment of figure-8 curve (steam engines)"],
                  ["Chebyshev Linkage", "Approximate", "Crossed 4R (1:2:2.5:2.5)", "Crossed coupler traces flat horizontal line over broad stride (walking legs, harvesters)"],
                  ["Pantograph Scaling Chain", "Exact path scaling", "Parallelogram 4R+2", "Maintains O–P–Q strictly collinear for scale factor k = OQ / OP = OB / OA [Sim 1.7]"],
              ], font_size=11)
    add_card(s23, 0.5, 5.8, 12.33, 1.1, "Solved Pantograph Check", [
        "If scaling factor k = 2.5 and input pen traces P = (60, 80) mm, scaled output moves strictly collinearly to Q = (2.5×60, 2.5×80) = (150, 200) mm."
    ], fill=SOFT_BLUE, border=SKY, body_size=12)

    # --- SLIDE 24: Session 8 - Toggle, Geneva & Ratchet ---
    s24 = new_slide(prs, "Session 8: Special Mechanisms", "Toggle Press, Geneva Indexing Wheel & Ratchet Drives", 24, TOTAL)
    s24.shapes.add_picture(figs["special"], Inches(0.5), Inches(1.1), width=Inches(12.33))
    add_card(s24, 0.5, 4.75, 4.0, 2.15, "Ackermann Steering (Ex.)", [
        "L=2700, W=1550, δ_i=34°:",
        "cot δ_o = cot(34°) + 1550/2700 ⇒ δ_o = 25.93°.",
        "Pure rolling around single ICR [Sim 1.14]."
    ], body_size=11.5)
    add_card(s24, 4.68, 4.75, 4.0, 2.15, "Geneva Indexing (Ex.)", [
        "Z=5 slots, R=60 mm @ 120 RPM:",
        "C = 60 / sin(36°) = 102.08 mm.",
        "Dwell = (Z+2)/(2Z) = 70.0% (350 ms) [Sim 1.13]."
    ], fill=SOFT_GREEN, border=EMERALD, accent=EMERALD, body_size=11.5)
    add_card(s24, 8.85, 4.75, 3.98, 2.15, "Toggle & Ratchet (Ex.)", [
        "Toggle at α=4°, F_in=180 N:",
        "IMA = 1/(2 tan 4°) = 7.15 ⇒ F_out = 1287 N.",
        "Ratchet & Pawl enforces 1-way indexing [9]."
    ], fill=SOFT_AMBER, border=AMBER, accent=RGBColor(146, 64, 14), body_size=11.5)

    # --- SLIDE 25: Session 8 - Extensions (Six-Bar & Compliant) ---
    s25 = new_slide(prs, "Session 8: Extensions", "Optional Extensions: Six-Bar Chains & Compliant Mechanisms", 25, TOTAL)
    add_card(s25, 0.5, 1.15, 6.0, 5.75, "Six-Bar Topologies (Stephenson vs. Watt) [1, Lec 5]", [
        "Core syllabus focuses on 4-link chains; many machines use 6-bar chains (n=6, j₁=7 ⇒ M=1) containing 2 ternary + 4 binary links.",
        "Watt Six-Bar Chain: Two ternary links are pinned directly together (used in quick-return shapers & nose landing gear).",
        "Stephenson Six-Bar Chain: Two ternary links are separated by binary couplers (used in Klann mechanical walking robots & car hood hinges)."
    ], body_size=12.5)
    add_card(s25, 6.8, 1.15, 6.03, 5.75, "Compliant Mechanisms (Beyond Core Syllabus) [6]", [
        "Gain mobility cleanly via elastic deflection of slender flexures instead of loose rolling/sliding pin joints.",
        "Advantages: Zero backlash, zero lubrication (ideal for space & cleanrooms), monolithic 3D printing (1 part!).",
        "Pseudo-Rigid-Body Model (PRBM): Approximates flexible living hinges as equivalent revolute pins + torsional springs at pivot factor γ ≈ 0.85.",
        "Prototype in Tinkerers' Lab using PETG/Polypropylene layers perpendicular to bend axis (Challenge #6)."
    ], fill=SOFT_BLUE, border=SKY, accent=NAVY, body_size=12.5)

    # --- SLIDE 26: Session 9 - Multi-Loop Problem Solving ---
    s26 = new_slide(prs, "Session 9: Problem-Solving", "Five-Step Decomposition & Multi-Loop Counting Tables", 26, TOTAL)
    add_card(s26, 0.5, 1.1, 12.33, 1.35, "Universal 5-Step Analysis Protocol", [
        "1. Anchor all stationary bearings as ONE Ground Link (1)   →   2. Number all moving bodies (Cylinder = 2 links)   →   3. Convert k-coincident pins to k−1 R-pairs   →   4. Subtract idle spins F_r   →   5. Verify assembly closure & exception symmetry."
    ], fill=SOFT_BLUE, border=SKY, body_size=11.5)
    add_table(s26, 0.5, 2.7, 6.0, 4.2,
              ["Excavator Slice (Ex #1)", "Count", "Role"],
              [
                  ["Chassis + Boom + Stick + Bucket + 2", "6 links", "Structural frame & bucket 4-bar"],
                  ["3 Hydraulic Cylinders (Barrel+Rod)", "6 links", "Linear actuator pairs"],
                  ["Revolute R (incl. 2 ternary pins)", "12 R-pairs", "Rotational pivots"],
                  ["Prismatic P (inside barrels)", "3 P", "Hydraulic extension"],
                  ["Kutzbach M = 3(12−1) − 2(15)", "M = 3 DOF", "Exact 3-spool control"],
              ], font_size=10.5)
    add_table(s26, 6.83, 2.7, 6.0, 4.2,
              ["Parallel Gripper (Ex #5)", "Count", "Role"],
              [
                  ["Body(1) + Pushrod(2) + 2 Couplers + 2 Jaws", "6 links", "Symmetric gripper loop"],
                  ["Prismatic P (body–pushrod)", "1 P", "Single actuator stroke"],
                  ["Shared Ternary Pin (2–3–4)", "j_eq = 2 R", "Coincident pushrod tip"],
                  ["Binary R-pins (3–5,4–6,1–5,1–6)", "4 R", "Jaw hinges"],
                  ["Kutzbach M = 3(6−1) − 2(7)", "M = 1 DOF", "Synchronized 2-jaw pinch"],
              ], font_size=10.5)

    # --- SLIDE 27: Session 9 - GATE & Exam Quick Checks ---
    s27 = new_slide(prs, "Session 9: Exam & GATE Traps", "NPTEL Lec 9 Parameter Windows & Rapid Exam Trap Busters", 27, TOTAL)
    add_card(s27, 0.5, 1.15, 6.0, 5.75, "NPTEL Lec 9 Ex. 2: Interval Partitioning [1, 2, 3, a]", [
        "Find all positive values of link 'a' satisfying closed Grashof motion:",
        "• 0 < a ≤ 1: a + 3 ≤ 1 + 2 = 3 ⇒ empty open set (Non-Grashof).",
        "• 1 < a ≤ 2: 1 + 3 ≤ a + 2 ⇒ a = 2 only (Change-Point).",
        "• 2 ≤ a ≤ 3: 1 + 3 ≤ 2 + a ⇒ 2 ≤ a ≤ 3 (All valid Grashof!).",
        "• a > 3: 1 + a ≤ 2 + 3 ⇒ 3 < a ≤ 4 (Closure 4 < 1+2+3 holds!).",
        "⇒ Combined Valid Corridor: 2 ≤ a ≤ 4 (verify live in Sim 1.3!)."
    ], body_size=12)
    add_card(s27, 6.8, 1.15, 6.03, 5.75, "Top 5 Exam & GATE Trap Busters", [
        "Trap 1: Counting 2 fixed frame bearings as 2 separate Ground Links (ALL fixed anchors form ONE Link 1!).",
        "Trap 2: Counting cam contact as j₁=1 (it is j₂=1 higher pair!).",
        "Trap 3: Forgetting F_r = 1 idle spin on cam rollers or S–S rods.",
        "Trap 4: Confusing β = 360°/Q with exact α/β = Q ⇒ β = 360°/(1 + Q).",
        "Trap 5: Treating negative Kutzbach count on Hooke/Delta chains as physical impossibility instead of redundant symmetry."
    ], fill=SOFT_AMBER, border=AMBER, accent=RGBColor(146, 64, 14), body_size=12)

    # --- SLIDE 28: Session 10 - Case Study (Serial Industrial Robots) ---
    s28 = new_slide(prs, "Session 10: Case Study 1", "Industrial Robot Degrees of Freedom: Serial Architectures", 28, TOTAL)
    add_table(s28, 0.5, 1.15, 12.33, 4.4,
              ["Robot Architecture", "Joint Notation", "n / j₁", "Spatial M", "Task Space & Primary Industrial Role"],
              [
                  ["Cartesian / Gantry", "PPP (Orthogonal)", "4 / 3", "3 DOF", "3D Box (X, Y, Z) — High-stiffness CNC gantry milling, 3D printing"],
                  ["SCARA", "RRPR", "5 / 4", "4 DOF", "(X, Y, Z, θ_z) — Rigid vertically, XY compliant for fast PCB insertion"],
                  ["Six-Axis Articulated", "6R Serial", "7 / 6", "6 DOF", "Full 6-DOF SE(3) Pose — Automotive welding, painting around obstacles"],
                  ["Collaborative (Cobot)", "7R Redundant", "8 / 7", "7 DOF", "6-DOF Pose + 1 Null-Space Self-Motion — Safe elbow dodge near humans"],
              ], font_size=11.5)
    add_card(s28, 0.5, 5.75, 12.33, 1.15, "Joint Space (C-Space) vs. Task Space [2, Ch. 2]", [
        "Joint angles q ∈ C-Space (dim M) map uniquely via Forward Kinematics x = f(q). When M > task dim (7R Cobot), infinite Inverse Kinematics branches enable collision-free posture adjustment!"
    ], fill=SOFT_BLUE, border=SKY, body_size=12)

    # --- SLIDE 29: Session 10 - Parallel Robots & Singularities ---
    s29 = new_slide(prs, "Session 10: Parallel Robots & Singularities", "Delta & Planar 3-RRR Parallel Robots: C-Space & det J = 0", 29, TOTAL)
    s29.shapes.add_picture(figs["parallel"], Inches(0.5), Inches(1.15), width=Inches(7.0))
    add_card(s29, 7.75, 1.15, 5.08, 5.75, "Parallel Paradoxes & Singularities [3]", [
        "Planar 3-RRR Robot: n = 8, j₁ = 9 pins ⇒ M = 3(7) − 18 = 3 DOF (X, Y, φ) with stationary base motors.",
        "Delta Spatial Robot: Parallelogram 4S limbs restrain pitch & roll identically across all 3 arms; naive 3D U-model gives −3 while physical M = 3 + 1 yaw = 4 DOF!",
        "Type I Singularity (Boundary): Arm straight/folded ⇒ det(J_q) = 0 (motion along boundary lost).",
        "Type II Singularity (Interior, Sim 1.15): Three passive struts concur at one point ⇒ det(J_x) = 0 (uncontrolled twist even when motors lock!)."
    ], fill=SOFT_AMBER, border=AMBER, accent=RGBColor(146, 64, 14), body_size=12)

    # --- SLIDE 30: Session 11 - Virtual Lab & Tinkerers' Lab Challenges ---
    s30 = new_slide(prs, "Session 11: Virtual Lab & Prototyping", "Simulation Pipeline & Sanjivani Tinkerers' Lab Fabrication", 30, TOTAL)
    add_table(s30, 0.5, 1.15, 12.33, 3.45,
              ["Engineering Tool", "License Classification", "Role in Unit I Mechanism Workflow"],
              [
                  ["KineLab (Browser)", "OER / MIT Course Platform", "Deterministic Kutzbach mobility, Grashof, γ(θ), Quick-Return, 3-RRR singularity checks"],
                  ["PMKS+ / Pyslvs-UI", "Free Web Tool / AGPLv3 Open Source", "Multi-bar coupler trajectory synthesis & DXF laser-cut contour export"],
                  ["FreeCAD / Project Chrono", "LGPLv2+ / BSD-3 Open Source", "Parametric multi-tier 3D CAD clearance verification & dynamic rigid-body contact"],
                  ["SOLIDWORKS Motion", "Commercial (University-Licensed)", "Professional Sanjivani CAD Lab 3D assembly mates, motor sweep & CSV export"],
              ], font_size=11)
    add_card(s30, 0.5, 4.8, 12.33, 2.1, "7 Hands-On Tinkerers' Lab Challenges & DFM Tolerances", [
        "1. Four-Bar Crank-Rocker (60° sweep)   •   2. Toggle Gripper (500 g load)   •   3. Single-Motor Klann Walker   •   4. Quick-Return Rig (Q=1.80)   •   5. Ackermann RC Chassis   •   6. Monolithic 3D-Printed Compliant Gripper   •   7. 2R Robotic Arm.",
        "DFM Tolerances: +0.15 mm laser kerf compensation on 4 mm acrylic bores; +0.25–0.35 mm FDM PLA diametral clearance; validate Q_exp via 60/120 fps frame counting!"
    ], fill=SOFT_GREEN, border=EMERALD, accent=EMERALD, body_size=12)

    # --- SLIDE 31: Beyond the Textbook - Research Spotlights ---
    s31 = new_slide(prs, "Beyond the Textbook", "Research Spotlights: Advanced Learning Beyond the Syllabus", 31, TOTAL)
    sp_rows = [
        ["1. Parallel Singularities [3]", "Gosselin & Angeles J_x ẋ + J_q q̇ = 0 locus mapping", "Sim 1.15 safe workspace mapping"],
        ["2. Compliant Mechanisms [6]", "Pseudo-Rigid-Body modeling of 3D-printed living hinges", "Challenge #6 hysteresis & strain test"],
        ["3. Spherical Origami Loops [1]", "λ = 3 intersecting axes explaining F = −2 spatial paradoxes", "Cardstock Miura-ori vertex study"],
        ["4. Biomimetic Gait Synthesis [1]", "Stephenson 6-bar / 8-bar D-shaped flat foot trajectories", "PMKS+ coupler flatness optimization"],
        ["5. Configuration Space [2]", "Torus manifolds vs. implicit closed-loop assembly branches", "Sim 1.2 Open (+1) vs Crossed (−1)"],
    ]
    add_table(s31, 0.5, 1.15, 12.33, 4.5, ["Research Spotlight", "Core Mathematical Principle", "Undergraduate Lab Investigation"], sp_rows, font_size=11.5)
    add_card(s31, 0.5, 5.85, 12.33, 1.05, "Research Integrity Commitment", [
        "All spotlights explicitly tagged 'Advanced Learning – Beyond the Syllabus' using solely verified publications (no fabricated papers, results, or DOIs)."
    ], fill=SOFT_BLUE, border=SKY, body_size=12)

    # --- SLIDE 32: Academic Correction Log & Verified IEEE References ---
    s32 = new_slide(prs, "References & Audit Log", "Academic Correction Log & Verified IEEE References", 32, TOTAL)
    add_table(s32, 0.5, 1.1, 6.2, 5.8,
              ["Fix ID", "Source Slide", "Correction Applied in KineLab"],
              [[c["id"], c["sourceLocation"].replace("unit_1_final.pptx — ", ""), c["correctedFormulation"][:95] + "..."] for c in DATA["UNIT1_CORRECTION_LOG"]], font_size=9.5)
    add_card(s32, 6.95, 1.1, 5.88, 5.8, "Verified IEEE Citations [1]–[10]", [
        f"[{r['id']}] {r['citationText'][:118]}{'...' if len(r['citationText']) > 118 else ''}" for r in DATA["UNIT1_IEEE_REFERENCES"][:7]
    ] + [
        "NOTE: NPTEL KMM Lecture 8 was not supplied in source pack — zero unverified Lecture 8 citations invented."
    ], fill=WHITE, border=NAVY, accent=NAVY, body_size=10)

    prs.save(OUT_PPTX)
    print(f"Successfully built {OUT_PPTX} ({len(prs.slides)} slides)")


if __name__ == "__main__":
    build_deck()
