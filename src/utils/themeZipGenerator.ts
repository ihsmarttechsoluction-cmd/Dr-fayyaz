import JSZip from 'jszip';
import { ThemeConfig } from '../types';

export async function generateWordPressThemeZip(config: ThemeConfig): Promise<Blob> {
  const zip = new JSZip();
  const folder = zip.folder('dr-fayyaz-urology-wordpress-theme-updated');

  if (!folder) {
    throw new Error('Could not create folder in ZIP');
  }

  // 1. style.css with WordPress Header
  const styleCss = `/*
Theme Name: Dr. Muhammad Fayyaz Urology Clinic Lahore
Theme URI: https://drfayyazurologist.com
Author: Dr. Muhammad Fayyaz Team
Author URI: https://drfayyazurologist.com
Description: Official WordPress theme for Dr. Muhammad Fayyaz, Consultant Urologist in Lahore at Iqra Medical Complex and Farooq Hospital. Features multi-hospital schedule, WhatsApp booking, and bilingual English/Urdu support.
Version: 2.1.0
Requires at least: 6.0
Tested up to: 6.7
Requires PHP: 7.4
License: GNU General Public License v2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html
Text Domain: dr-fayyaz-urology
Domain Path: /languages
*/

:root {
  --primary-color: ${config.primaryColor};
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: #1e293b;
  background-color: #f8fafc;
  margin: 0;
  padding: 0;
}
`;
  folder.file('style.css', styleCss);

  // 2. functions.php with WordPress Customizer settings matching setup guide
  const functionsPhp = `<?php
/**
 * Dr. Muhammad Fayyaz Urology Theme Functions
 *
 * @package dr-fayyaz-urology
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly.
}

function dr_fayyaz_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('custom-logo', array(
        'height'      => 80,
        'width'       => 280,
        'flex-height' => true,
        'flex-width'  => true,
    ));
    register_nav_menus(array(
        'primary' => __('Primary Navigation', 'dr-fayyaz-urology'),
        'footer'  => __('Footer Menu', 'dr-fayyaz-urology'),
    ));
}
add_action('after_setup_theme', 'dr_fayyaz_theme_setup');

/**
 * Enqueue scripts and styles.
 */
function dr_fayyaz_scripts() {
    wp_enqueue_style('dr-fayyaz-fonts', 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap', array(), null);
    wp_enqueue_style('dr-fayyaz-tailwind', 'https://cdn.tailwindcss.com', array(), null);
    wp_enqueue_style('dr-fayyaz-main-style', get_stylesheet_uri(), array(), '2.1.0');
}
add_action('wp_enqueue_scripts', 'dr_fayyaz_scripts');

/**
 * Customizer Section: Dr Fayyaz Website Details
 * As required by the setup guide!
 */
function dr_fayyaz_customize_register($wp_customize) {
    // Add Clinic Section
    $wp_customize->add_section('dr_fayyaz_website_details', array(
        'title'       => __('Dr Fayyaz Website Details', 'dr-fayyaz-urology'),
        'description' => __('Configure clinic phone, WhatsApp, appointment email, and hospital settings.', 'dr-fayyaz-urology'),
        'priority'    => 30,
    ));

    // Phone / WhatsApp
    $wp_customize->add_setting('dr_fayyaz_phone', array(
        'default'           => '${config.phone}',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('dr_fayyaz_phone', array(
        'label'    => __('Clinic Phone / WhatsApp', 'dr-fayyaz-urology'),
        'section'  => 'dr_fayyaz_website_details',
        'type'     => 'text',
    ));

    // Appointment Email
    $wp_customize->add_setting('dr_fayyaz_email', array(
        'default'           => '${config.email}',
        'sanitize_callback' => 'sanitize_email',
    ));
    $wp_customize->add_control('dr_fayyaz_email', array(
        'label'    => __('Appointment Email Address', 'dr-fayyaz-urology'),
        'section'  => 'dr_fayyaz_website_details',
        'type'     => 'email',
    ));

    // Google Maps Embed URL
    $wp_customize->add_setting('dr_fayyaz_maps_url', array(
        'default'           => '${config.mapsEmbedUrl}',
        'sanitize_callback' => 'esc_url_raw',
    ));
    $wp_customize->add_control('dr_fayyaz_maps_url', array(
        'label'       => __('Google Maps Embed URL', 'dr-fayyaz-urology'),
        'description' => __('Paste the iframe src URL from Google Maps.', 'dr-fayyaz-urology'),
        'section'     => 'dr_fayyaz_website_details',
        'type'        => 'url',
    ));
}
add_action('customize_register', 'dr_fayyaz_customize_register');
`;
  folder.file('functions.php', functionsPhp);

  // 3. header.php
  const headerPhp = `<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class('bg-slate-50 text-slate-800 antialiased'); ?>>
<?php wp_body_open(); ?>

<header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Dr. Muhammad Fayyaz
        </a>

        <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#schedule" class="hover:text-teal-800 transition-colors whitespace-nowrap shrink-0">Clinic Schedule</a>
            <a href="#treatments" class="hover:text-teal-800 transition-colors whitespace-nowrap shrink-0">Treatments</a>
            <a href="#about" class="hover:text-teal-800 transition-colors whitespace-nowrap shrink-0">About Doctor</a>
            <a href="#reviews" class="hover:text-teal-800 transition-colors whitespace-nowrap shrink-0">Patient Reviews</a>
            <a href="#faq" class="hover:text-teal-800 transition-colors whitespace-nowrap shrink-0">FAQ</a>
        </nav>

        <div class="flex items-center gap-3 shrink-0">
            <a href="https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 text-xs font-semibold text-white bg-teal-800 rounded-lg hover:bg-teal-900 transition-colors whitespace-nowrap shrink-0 shadow-sm">
                WhatsApp: ${config.phone}
            </a>
        </div>
    </div>
</header>
`;
  folder.file('header.php', headerPhp);

  // 4. footer.php
  const footerPhp = `<footer class="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-slate-800">
            <div>
                <h3 class="text-lg font-bold text-white mb-3">Dr. Muhammad Fayyaz</h3>
                <p class="text-sm text-slate-400 mb-4 leading-relaxed">
                    Consultant Urologist & Andrologist in Lahore. Specialized in laser kidney stone management, bipolar TURP, and male fertility.
                </p>
                <p class="text-sm text-slate-400">Phone / WhatsApp: <strong class="text-white">${config.phone}</strong></p>
                <p class="text-sm text-slate-400">Email: <strong class="text-white">${config.email}</strong></p>
            </div>
            <div>
                <h4 class="text-sm font-semibold uppercase tracking-wider text-teal-400 mb-3">Clinic Branches</h4>
                <ul class="text-sm space-y-2 text-slate-400">
                    <li><strong class="text-slate-200">Iqra Medical Complex:</strong> Mon–Sat 7:00 PM–9:00 PM</li>
                    <li><strong class="text-slate-200">Farooq Hospital DHA:</strong> Tue & Thu 4:00 PM–6:00 PM</li>
                    <li><strong class="text-slate-200">Farooq Hospital Iqbal Town:</strong> Mon, Wed, Sat 4:00 PM–6:00 PM</li>
                </ul>
            </div>
            <div>
                <h4 class="text-sm font-semibold uppercase tracking-wider text-teal-400 mb-3">Important Notice</h4>
                <p class="text-xs text-slate-400 leading-relaxed mb-3">
                    Appointment form submissions are requests only; clinic coordinator will contact you to confirm. Please do not submit confidential lab reports or emergency details.
                </p>
                <p class="text-xs text-slate-500">
                    In emergency urological situations, please visit Iqra Medical Complex or Farooq Hospital ER immediately.
                </p>
            </div>
        </div>
        <div class="pt-8 text-center text-xs text-slate-500">
            &copy; <?php echo date('Y'); ?> Dr. Muhammad Fayyaz Urologist Lahore. All rights reserved. Built for WordPress.
        </div>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
`;
  folder.file('footer.php', footerPhp);

  // 5. front-page.php
  const frontPagePhp = `<?php
/**
 * Template Name: Dr Fayyaz Front Page
 *
 * @package dr-fayyaz-urology
 */

get_header(); ?>

<main id="primary" class="site-main">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-b from-teal-900 to-slate-900 text-white py-20 lg:py-28">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl">
                <p class="text-teal-300 font-medium text-sm tracking-wide mb-3">MBBS · FCPS (Urology) · Specialist Endourologist</p>
                <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
                    Dr. Muhammad Fayyaz
                </h1>
                <p class="text-lg sm:text-xl text-slate-300 mb-8 leading-relaxed">
                    Consultant Urologist & Andrologist in Lahore. Providing advanced laser treatments for kidney stones, prostate conditions, and male reproductive health at Iqra Medical Complex and Farooq Hospital.
                </p>
                <div class="flex flex-wrap items-center gap-4">
                    <a href="#appointment" class="px-6 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold rounded-lg shadow-lg transition-colors whitespace-nowrap">
                        Book Clinic Appointment
                    </a>
                    <a href="https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" rel="noopener noreferrer" class="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg border border-white/20 transition-colors whitespace-nowrap">
                        WhatsApp: ${config.phone}
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Clinic Locations Strip -->
    <section id="schedule" class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-2xl mx-auto mb-12">
                <h2 class="text-3xl font-bold text-slate-900 mb-3">Clinic Timings & Locations</h2>
                <p class="text-slate-600">Available at three premier medical centers across Lahore.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="p-6 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 class="text-xl font-bold text-slate-900 mb-2">Iqra Medical Complex</h3>
                    <p class="text-sm text-slate-500 mb-4">Johar Town / Jail Road, Lahore</p>
                    <div class="text-sm text-slate-700 font-semibold mb-2">Schedule:</div>
                    <div class="text-sm text-teal-800 font-medium bg-teal-50 px-3 py-2 rounded mb-4">Monday to Saturday · 7:00 PM – 9:00 PM</div>
                    <a href="#appointment" class="text-xs font-semibold text-teal-700 hover:text-teal-900">Request Appointment &rarr;</a>
                </div>
                <div class="p-6 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 class="text-xl font-bold text-slate-900 mb-2">Farooq Hospital, DHA</h3>
                    <p class="text-sm text-slate-500 mb-4">DHA Phase 3, Lahore</p>
                    <div class="text-sm text-slate-700 font-semibold mb-2">Schedule:</div>
                    <div class="text-sm text-teal-800 font-medium bg-teal-50 px-3 py-2 rounded mb-4">Tuesday and Thursday · 4:00 PM – 6:00 PM</div>
                    <a href="#appointment" class="text-xs font-semibold text-teal-700 hover:text-teal-900">Request Appointment &rarr;</a>
                </div>
                <div class="p-6 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 class="text-xl font-bold text-slate-900 mb-2">Farooq Hospital, Iqbal Town</h3>
                    <p class="text-sm text-slate-500 mb-4">Asim Block, Allama Iqbal Town, Lahore</p>
                    <div class="text-sm text-slate-700 font-semibold mb-2">Schedule:</div>
                    <div class="text-sm text-teal-800 font-medium bg-teal-50 px-3 py-2 rounded mb-4">Monday, Wednesday & Saturday · 4:00 PM – 6:00 PM</div>
                    <a href="#appointment" class="text-xs font-semibold text-teal-700 hover:text-teal-900">Request Appointment &rarr;</a>
                </div>
            </div>
        </div>
    </section>
</main>

<?php get_footer(); ?>
`;
  folder.file('front-page.php', frontPagePhp);
  folder.file('index.php', frontPagePhp);

  // 6. readme.txt matching the setup guide provided by user
  const readmeTxt = `=== Dr. Muhammad Fayyaz Urology Clinic Lahore ===
Contributors: Dr. Muhammad Fayyaz
Tags: medical, urology, doctor, clinic, lahore, appointment
Requires at least: 6.0
Tested up to: 6.7
Stable tag: 2.1.0
License: GPLv2 or later

Dr. Muhammad Fayyaz Urologist Lahore - WordPress Setup Guide

== CONTACT DETAILS ==
- Clinic phone / WhatsApp: ${config.phone}
- Appointment email: ${config.email}

== CLINIC SCHEDULE ==
1. Iqra Medical Complex — Monday to Saturday, 7:00 PM–9:00 PM
2. Farooq Hospital, DHA — Tuesday and Thursday, 4:00 PM–6:00 PM
3. Farooq Hospital, Allama Iqbal Town — Monday, Wednesday and Saturday, 4:00 PM–6:00 PM

== INSTALLATION INSTRUCTIONS ==
1. Buy domain and hosting (e.g., drmuhammadfayyaz.com, drfayyazurologist.com, drfayyaz.com.pk).
2. Install WordPress and configure SSL/HTTPS.
3. In WordPress Dashboard, go to Appearance -> Themes -> Add New Theme -> Upload Theme.
4. Upload this ZIP package and activate it.
5. Go to Appearance -> Customize -> Dr Fayyaz Website Details to verify contacts and add your Google Maps embed URL.
6. Configure SMTP plugin (e.g. WP Mail SMTP) with ${config.email}.
7. Install Yoast SEO or Rank Math.
`;
  folder.file('readme.txt', readmeTxt);

  return await zip.generateAsync({ type: 'blob' });
}
