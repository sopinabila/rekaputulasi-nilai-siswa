// Seluruh identitas dan angka berikut adalah ilustrasi untuk prototipe.
export const initialStudents = [
  // --- KELOMPOK A (13 Anak) ---
  { id: 'S-001', name: 'Alya Putri', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'AP', tone: 'rose' },
  { id: 'S-002', name: 'Naila Zahra', groupId: 'A', status: 'Aktif', attendance: 'Izin', initials: 'NZ', tone: 'lilac' },
  { id: 'S-003', name: 'Dimas Anggara', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'DA', tone: 'blue' },
  { id: 'S-004', name: 'Siti Aminah', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'SA', tone: 'rose' },
  { id: 'S-005', name: 'Ahmad Fauzan', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'AF', tone: 'mint' },
  { id: 'S-006', name: 'Salsabila Zahra', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'SZ', tone: 'gold' },
  { id: 'S-007', name: 'M. Rizki Alfarezi', groupId: 'A', status: 'Aktif', attendance: 'Sakit', initials: 'MR', tone: 'blue' },
  { id: 'S-008', name: 'Kanza Khairunnisa', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'KK', tone: 'lilac' },
  { id: 'S-009', name: 'Zidan Al Farizi', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'ZA', tone: 'rose' },
  { id: 'S-010', name: 'Nasywa Aulia', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'NA', tone: 'mint' },
  { id: 'S-011', name: 'Fathan Mubina', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'FM', tone: 'gold' },
  { id: 'S-012', name: 'Zahira Talita', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'ZT', tone: 'blue' },
  { id: 'S-013', name: 'Alif Ramadhan', groupId: 'A', status: 'Aktif', attendance: 'Hadir', initials: 'AR', tone: 'rose' },

  // --- KELOMPOK B (13 Anak) ---
  { id: 'S-014', name: 'Rafi Akbar', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'RA', tone: 'blue' },
  { id: 'S-015', name: 'Faris Maulana', groupId: 'B', status: 'Aktif', attendance: 'Sakit', initials: 'FM', tone: 'gold' },
  { id: 'S-016', name: 'Rizky Pratama', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'RP', tone: 'mint' },
  { id: 'S-017', name: 'Dewi Lestari', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'DL', tone: 'lilac' },
  { id: 'S-018', name: 'Muhammad Al Fatih', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'MA', tone: 'rose' },
  { id: 'S-019', name: 'Keisha Azzahra', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'KA', tone: 'blue' },
  { id: 'S-020', name: 'Gibran Rakabuming', groupId: 'B', status: 'Aktif', attendance: 'Alpa', initials: 'GR', tone: 'mint' },
  { id: 'S-021', name: 'Shanum Talita', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'ST', tone: 'gold' },
  { id: 'S-022', name: 'Arkananta Putra', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'AP', tone: 'lilac' },
  { id: 'S-023', name: 'Kirana Ayudya', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'KA', tone: 'rose' },
  { id: 'S-024', name: 'Bagas Mahendra', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'BM', tone: 'blue' },
  { id: 'S-025', name: 'Naura Syifa', groupId: 'B', status: 'Aktif', attendance: 'Izin', initials: 'NS', tone: 'mint' },
  { id: 'S-026', name: 'Erlangga Putra', groupId: 'B', status: 'Aktif', attendance: 'Hadir', initials: 'EP', tone: 'gold' },

  // --- KELOMPOK C (12 Anak) ---
  { id: 'S-027', name: 'Hana Safitri', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'HS', tone: 'mint' },
  { id: 'S-028', name: 'Zidan Fadhil', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'ZF', tone: 'blue' },
  { id: 'S-029', name: 'Fajar Nugroho', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'FN', tone: 'gold' },
  { id: 'S-030', name: 'Intan Permata', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'IP', tone: 'rose' },
  { id: 'S-031', name: 'Farhan Al Ghifari', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'FA', tone: 'lilac' },
  { id: 'S-032', name: 'Nadine Amira', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'NA', tone: 'mint' },
  { id: 'S-033', name: 'Reza Pahlevi', groupId: 'C', status: 'Aktif', attendance: 'Sakit', initials: 'RP', tone: 'blue' },
  { id: 'S-034', name: 'Qiana Salsabila', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'QS', tone: 'gold' },
  { id: 'S-035', name: 'Dafa Pratama', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'DP', tone: 'rose' },
  { id: 'S-036', name: 'Zaskia Mecca', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'ZM', tone: 'lilac' },
  { id: 'S-037', name: 'Kenzo Al Gibran', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'KA', tone: 'mint' },
  { id: 'S-038', name: 'Talita Zahra', groupId: 'C', status: 'Aktif', attendance: 'Hadir', initials: 'TZ', tone: 'blue' },

  // --- KELOMPOK D (12 Anak) ---
  { id: 'S-039', name: 'Maryam Aulia', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'MA', tone: 'lilac' },
  { id: 'S-040', name: 'Ibrahim Naufal', groupId: 'D', status: 'Nonaktif', attendance: 'Alpa', initials: 'IN', tone: 'gold' },
  { id: 'S-041', name: 'Bayu Saputra', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'BS', tone: 'blue' },
  { id: 'S-042', name: 'Rini Wulandari', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'RW', tone: 'mint' },
  { id: 'S-043', name: 'Dzaky Al Fikri', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'DA', tone: 'rose' },
  { id: 'S-044', name: 'Aisyah Humaira', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'AH', tone: 'lilac' },
  { id: 'S-045', name: 'Rafka Ramadhan', groupId: 'D', status: 'Aktif', attendance: 'Izin', initials: 'RR', tone: 'gold' },
  { id: 'S-046', name: 'Syaqira Keyla', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'SK', tone: 'blue' },
  { id: 'S-047', name: 'Yusuf Al Ayyubi', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'YA', tone: 'mint' },
  { id: 'S-048', name: 'Fatimah Az Zahra', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'FA', tone: 'rose' },
  { id: 'S-049', name: 'Mikail Hamizan', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'MH', tone: 'lilac' },
  { id: 'S-050', name: 'Shakira Anindya', groupId: 'D', status: 'Aktif', attendance: 'Hadir', initials: 'SA', tone: 'gold' },
]

export const initialTeachers = [
  { id: 'G-001', name: 'Indah Pramitha Sari', groupId: 'A', status: 'Aktif', initials: 'AR', tone: 'mint' },
  { id: 'G-002', name: 'Siti Anisa Ramdhania', groupId: 'B', status: 'Aktif', initials: 'ZN', tone: 'lilac' },
  { id: 'G-003', name: 'Biji Nurbiyanti', groupId: 'C', status: 'Aktif', initials: 'MK', tone: 'rose' },
  { id: 'G-004', name: 'Fitriva', groupId: 'D', status: 'Aktif', initials: 'SA', tone: 'blue' },
]

export const initialGroups = [
  { id: 'A', name: 'Kelompok A', teacherId: 'G-001', capacity: 12, status: 'Aktif' },
  { id: 'B', name: 'Kelompok B', teacherId: 'G-002', capacity: 12, status: 'Aktif' },
  { id: 'C', name: 'Kelompok C', teacherId: 'G-003', capacity: 12, status: 'Aktif' },
  { id: 'D', name: 'Kelompok D', teacherId: 'G-004', capacity: 12, status: 'Aktif' },
]

export const demoStudents = initialStudents.slice(0, 4).map(student => ({ ...student, group: `Kelompok ${student.groupId}` }))

export const academicYears = ['2025/2026', '2026/2027']
export const semesters = ['Ganjil', 'Genap']

function toLocalDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const recentSchoolDates = []
const dateCursor = new Date()
recentSchoolDates.push(toLocalDate(dateCursor))
while (recentSchoolDates.length < 20) {
  dateCursor.setDate(dateCursor.getDate() - 1)
  if (dateCursor.getDay() !== 0 && dateCursor.getDay() !== 6) recentSchoolDates.push(toLocalDate(dateCursor))
}
const attendancePattern = ['Hadir', 'Hadir', 'Hadir', 'Hadir', 'Hadir', 'Izin', 'Hadir', 'Sakit', 'Hadir', 'Alpa']
export const initialAttendance = recentSchoolDates.flatMap((date, dateIndex) => initialStudents.filter(student => student.status === 'Aktif').map((student, studentIndex) => ({
  id: `${date}-${student.id}`,
  studentId: student.id,
  date,
  status: attendancePattern[(dateIndex + studentIndex) % attendancePattern.length],
  year: '2026/2027',
  semester: 'Ganjil',
})))

export const menuGroups = [
  { label: 'MENU UTAMA', items: [
    { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
    { id: 'siswa', label: 'Data Siswa', icon: 'users' },
    { id: 'guru', label: 'Data Guru', icon: 'teacher' },
    { id: 'kelompok', label: 'Kelompok Kelas', icon: 'layers' },
  ] },
  { label: 'AKADEMIK', items: [
    { id: 'periode', label: 'Tahun Ajaran', icon: 'calendar' },
    { id: 'absensi', label: 'Absensi Harian', icon: 'check' },
    { id: 'rekap', label: 'Rekapitulasi', icon: 'chart' },
    { id: 'narasi', label: 'Narasi Perkembangan', icon: 'note' },
    { id: 'laporan', label: 'Laporan PDF', icon: 'file' },
  ] },
]
