<?php
// list.php - scans the content/ folder and returns everything as JSON.
// Plain PHP 7.4+, no libraries, no database. It only reads, never writes.
// Server layout:  /api/list.php   and   /content/...
// Paths in the answer are relative to the site root, e.g. "content/team-photo/a.jpg".

error_reporting(0);
ini_set('display_errors', '0');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=60');

$ROOT = dirname(__DIR__) . '/content';
$IMAGE_EXT = array('jpg', 'jpeg', 'png', 'webp', 'avif', 'svg');
$warnings = array();

// Warnings are short messages for the media cell, shown by check-content and the console.
function warn($msg)
{
    global $warnings;
    $warnings[] = $msg;
}

// A name is safe when it is not empty, has no "..", no slash and does not start with a dot.
function safe_name($name)
{
    return $name !== '' && strpos($name, '..') === false
        && strpos($name, '/') === false && strpos($name, '\\') === false
        && $name[0] !== '.';
}

// Make "content/events/a b/x.jpg" safe for a URL.
function url_path($parts)
{
    return implode('/', array_map('rawurlencode', $parts));
}

// Names inside a folder (files or folders), sorted naturally. Empty list when missing.
function list_names($dir)
{
    if (!is_dir($dir)) {
        return array();
    }
    $items = @scandir($dir);
    if ($items === false) {
        return array();
    }
    $names = array();
    foreach ($items as $item) {
        if (safe_name($item)) {
            $names[] = $item;
        }
    }
    usort($names, 'strnatcasecmp');
    return $names;
}

function is_image($name)
{
    global $IMAGE_EXT;
    return in_array(strtolower(pathinfo($name, PATHINFO_EXTENSION)), $IMAGE_EXT, true);
}

// Image URLs of one folder. $parts is the folder path below the site root.
function list_images($parts)
{
    global $ROOT;
    $dir = dirname($ROOT) . '/' . implode('/', $parts);
    $out = array();
    foreach (list_names($dir) as $name) {
        if (is_file($dir . '/' . $name) && is_image($name)) {
            $out[] = url_path(array_merge($parts, array($name)));
        }
    }
    return $out;
}

// Read a json file. Returns null (and adds a warning) when missing or broken.
function read_json($file, $label)
{
    if (!is_file($file)) {
        warn($label . ' is missing');
        return null;
    }
    $text = @file_get_contents($file);
    $data = $text === false ? null : json_decode($text, true);
    if (!is_array($data)) {
        warn($label . ' is not valid json');
        return null;
    }
    return $data;
}

function text_of($value)
{
    return is_string($value) ? $value : '';
}

// ---------- events ----------
function read_events()
{
    global $ROOT;
    $events = array();
    $base = $ROOT . '/events';
    if (!is_dir($base)) {
        warn('content/events folder is missing');
        return $events;
    }
    foreach (list_names($base) as $slug) {
        $dir = $base . '/' . $slug;
        if (!is_dir($dir)) {
            continue;
        }
        $raw = read_json($dir . '/info.json', 'events/' . $slug . '/info.json');
        $raw = $raw === null ? array() : $raw;
        $info = array(
            'name' => text_of(isset($raw['name']) ? $raw['name'] : '') ?: $slug,
            'date' => text_of(isset($raw['date']) ? $raw['date'] : ''),
            'venue' => text_of(isset($raw['venue']) ? $raw['venue'] : ''),
            'description' => text_of(isset($raw['description']) ? $raw['description'] : ''),
        );
        // Cover: cover.jpg, cover.jpeg, cover.png, cover.webp or cover.avif
        $cover = null;
        $pdfs = array();
        $docPdf = null;
        foreach (list_names($dir) as $file) {
            if (!is_file($dir . '/' . $file)) {
                continue;
            }
            if ($cover === null && is_image($file)
                && strtolower(pathinfo($file, PATHINFO_FILENAME)) === 'cover') {
                $cover = url_path(array('content', 'events', $slug, $file));
            }
            if (strtolower(pathinfo($file, PATHINFO_EXTENSION)) === 'pdf') {
                $pdfs[] = $file;
                if (strtolower($file) === 'documentation.pdf') {
                    $docPdf = $file;
                }
            }
        }
        // PDF rule: documentation.pdf if present, otherwise the first .pdf in natural order.
        $pdfName = $docPdf !== null ? $docPdf : (count($pdfs) > 0 ? $pdfs[0] : null);
        $pdf = $pdfName !== null
            ? url_path(array('content', 'events', $slug, $pdfName)) : null;
        $events[] = array(
            'slug' => $slug,
            'info' => $info,
            'cover' => $cover,
            'pdf' => $pdf,
            'pdfName' => $pdfName,
            'photos' => list_images(array('content', 'events', $slug, 'photos')),
        );
    }
    // Newest first. Events without a date go to the end.
    usort($events, function ($a, $b) {
        return strcmp($b['info']['date'], $a['info']['date']) ?: strnatcasecmp($b['slug'], $a['slug']);
    });
    return $events;
}

// ---------- committee (three CSV files: faculty, te, se) ----------
function slug_from_name($name)
{
    $s = strtolower(trim($name));
    $s = preg_replace('/[^a-z0-9]+/', '-', $s);
    return trim($s, '-');
}

function find_committee_photo($photo, $photosDir)
{
    if ($photo === '' || !safe_name($photo) || !is_dir($photosDir)) {
        return null;
    }
    if (is_file($photosDir . '/' . $photo)) {
        return $photo;
    }
    $stem = strtolower(pathinfo($photo, PATHINFO_FILENAME));
    $svgFall = null;
    foreach (list_names($photosDir) as $cand) {
        if (is_file($photosDir . '/' . $cand) && is_image($cand)
            && strtolower(pathinfo($cand, PATHINFO_FILENAME)) === $stem) {
            if (strtolower(pathinfo($cand, PATHINFO_EXTENSION)) === 'svg') {
                $svgFall = $cand;
            } else {
                return $cand;
            }
        }
    }
    return $svgFall;
}

function match_header_col($cell)
{
    $h = trim(strtolower(preg_replace('/^\xEF\xBB\xBF/', '', $cell)));
    $h = trim(preg_replace('/[^a-z0-9]+/', ' ', $h));
    if (in_array($h, array('name', 'name of staff', 'full name', 'member name', 'student name', 'faculty name'), true)) {
        return 'name';
    }
    if (in_array($h, array('role', 'post', 'charge', 'position', 'committee role'), true)) {
        return 'role';
    }
    if (in_array($h, array('department', 'dept', 'branch', 'designation', 'class', 'division'), true)) {
        return 'department';
    }
    if (in_array($h, array('photo', 'photo name', 'image', 'picture', 'pic', 'avatar', 'file'), true)) {
        return 'photo';
    }
    return null;
}

function parse_csv_rows($text)
{
    $text = preg_replace('/^\xEF\xBB\xBF/', '', $text);
    $rows = array();
    $row = array();
    $field = '';
    $inQuotes = false;
    $len = strlen($text);
    for ($i = 0; $i < $len; $i++) {
        $ch = $text[$i];
        if ($inQuotes) {
            if ($ch === '"') {
                if ($i + 1 < $len && $text[$i + 1] === '"') {
                    $field .= '"';
                    $i++;
                } else {
                    $inQuotes = false;
                }
            } else {
                $field .= $ch;
            }
        } else {
            if ($ch === '"') {
                $inQuotes = true;
            } elseif ($ch === ',') {
                $row[] = trim($field);
                $field = '';
            } elseif ($ch === "\n" || $ch === "\r") {
                if ($ch === "\r" && $i + 1 < $len && $text[$i + 1] === "\n") {
                    $i++;
                }
                $row[] = trim($field);
                $rows[] = $row;
                $row = array();
                $field = '';
            } else {
                $field .= $ch;
            }
        }
    }
    if ($field !== '' || count($row) > 0) {
        $row[] = trim($field);
        $rows[] = $row;
    }
    return $rows;
}

function read_committee_csv($group, $candidates)
{
    global $ROOT;
    $dir = $ROOT . '/committee';
    $photosDir = $dir . '/photos';
    if (!is_dir($dir)) {
        warn('content/committee folder is missing');
        return array();
    }
    $foundFile = null;
    $existing = list_names($dir);
    foreach ($candidates as $want) {
        foreach ($existing as $actual) {
            if (strtolower($actual) === strtolower($want) && is_file($dir . '/' . $actual)) {
                $foundFile = $actual;
                break 2;
            }
        }
    }
    if ($foundFile === null) {
        warn('committee/' . $candidates[0] . ' is missing');
        return array();
    }
    $raw = @file_get_contents($dir . '/' . $foundFile);
    if ($raw === false || trim($raw) === '') {
        warn('committee/' . $foundFile . ' is empty');
        return array();
    }
    $rows = parse_csv_rows($raw);
    $cols = null;
    $headerLine = -1;
    foreach ($rows as $idx => $r) {
        $map = array('name' => -1, 'role' => -1, 'department' => -1, 'photo' => -1);
        foreach ($r as $cIdx => $cell) {
            $kind = match_header_col($cell);
            if ($kind !== null && $map[$kind] === -1) {
                $map[$kind] = $cIdx;
            }
        }
        if ($map['name'] !== -1) {
            $cols = $map;
            $headerLine = $idx;
            break;
        }
    }
    if ($cols === null) {
        warn('committee/' . $foundFile . ' has no Name header row');
        return array();
    }
    $members = array();
    $rowCount = count($rows);
    for ($i = $headerLine + 1; $i < $rowCount; $i++) {
        $r = $rows[$i];
        $nonEmpty = false;
        foreach ($r as $cell) {
            if ($cell !== '') {
                $nonEmpty = true;
                break;
            }
        }
        if (!$nonEmpty) {
            continue;
        }
        $name = isset($r[$cols['name']]) ? trim($r[$cols['name']]) : '';
        if ($name === '') {
            warn('committee/' . $foundFile . ' row ' . ($i + 1) . ' has no name');
            continue;
        }
        $role = ($cols['role'] !== -1 && isset($r[$cols['role']])) ? trim($r[$cols['role']]) : '';
        $dept = ($cols['department'] !== -1 && isset($r[$cols['department']])) ? trim($r[$cols['department']]) : '';
        $photoCol = ($cols['photo'] !== -1 && isset($r[$cols['photo']])) ? trim($r[$cols['photo']]) : '';
        if ($photoCol !== '') {
            $photo = pathinfo($photoCol, PATHINFO_EXTENSION) === '' ? ($photoCol . '.jpg') : $photoCol;
        } else {
            $slug = slug_from_name($name);
            $photo = ($slug !== '' ? $slug : 'member') . '.jpg';
        }
        $actualPhoto = find_committee_photo($photo, $photosDir);
        $photoUrl = null;
        if ($actualPhoto !== null) {
            $photoUrl = url_path(array('content', 'committee', 'photos', $actualPhoto));
        } else {
            warn('photo of ' . $name . ' (' . $photo . ') is missing');
        }
        $members[] = array(
            'name' => $name,
            'role' => $role,
            'department' => $dept,
            'group' => $group,
            'photo' => $photo,
            'photoUrl' => $photoUrl,
        );
    }
    return $members;
}

function read_committee()
{
    return array(
        'faculty' => read_committee_csv('faculty', array('faculty.csv', 'Faculty_Committee.csv')),
        'te' => read_committee_csv('te', array('te.csv', 'TE_Committee.csv')),
        'se' => read_committee_csv('se', array('se.csv', 'SE_Committee.csv')),
    );
}

// ---------- college ----------
function text_list($raw, $key)
{
    $out = array();
    if (isset($raw[$key]) && is_array($raw[$key])) {
        foreach ($raw[$key] as $v) {
            if (is_string($v) && trim($v) !== '') {
                $out[] = trim($v);
            }
        }
    }
    return $out;
}

function read_college()
{
    global $ROOT;
    $raw = read_json($ROOT . '/college/details.json', 'college/details.json');
    if ($raw === null) {
        return null;
    }
    return array(
        'name' => text_of(isset($raw['name']) ? $raw['name'] : ''),
        'website' => text_of(isset($raw['website']) ? $raw['website'] : ''),
        'address' => text_of(isset($raw['address']) ? $raw['address'] : ''),
        'phones' => text_list($raw, 'phones'),
        'mobiles' => text_list($raw, 'mobiles'),
        'email' => text_of(isset($raw['email']) ? $raw['email'] : ''),
        'culturalEmail' => text_of(isset($raw['culturalEmail']) ? $raw['culturalEmail'] : ''),
        'culturalInstagram' => text_of(isset($raw['culturalInstagram']) ? $raw['culturalInstagram'] : ''),
        'instagram' => text_of(isset($raw['instagram']) ? $raw['instagram'] : ''),
        'facebook' => text_of(isset($raw['facebook']) ? $raw['facebook'] : ''),
        'youtube' => text_of(isset($raw['youtube']) ? $raw['youtube'] : ''),
        'linkedin' => text_of(isset($raw['linkedin']) ? $raw['linkedin'] : ''),
        'mapEmbed' => text_of(isset($raw['mapEmbed']) ? $raw['mapEmbed'] : ''),
        'mapLink' => text_of(isset($raw['mapLink']) ? $raw['mapLink'] : ''),
        'coordinates' => text_of(isset($raw['coordinates']) ? $raw['coordinates'] : ''),
    );
}

// ---------- build the answer ----------
$result = array(
    'teamPhoto' => null,
    'teamPhotos' => array(),
    'highlights' => array(),
    'events' => array(),
    'committee' => array('faculty' => array(), 'te' => array(), 'se' => array()),
    'college' => null,
    'warnings' => array(),
);

try {
    $team = list_images(array('content', 'team-photo'));
    $result['teamPhotos'] = $team;
    $result['teamPhoto'] = count($team) > 0 ? $team[0] : null;
    if ($result['teamPhoto'] === null) {
        warn('no team photo in content/team-photo');
    }
    $result['highlights'] = list_images(array('content', 'highlights'));
    $result['events'] = read_events();
    $result['committee'] = read_committee();
    $result['college'] = read_college();
} catch (Throwable $e) {
    warn('the content folder could not be read');
}

$result['warnings'] = $warnings;
echo json_encode($result, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
