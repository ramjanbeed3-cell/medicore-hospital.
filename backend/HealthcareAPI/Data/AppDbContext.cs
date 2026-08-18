using Microsoft.EntityFrameworkCore;
using HealthcareAPI.Models;

namespace HealthcareAPI.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Department> Departments => Set<Department>();
    public DbSet<StaffRoom> StaffRooms => Set<StaffRoom>();
    public DbSet<Doctor> Doctors => Set<Doctor>();
    public DbSet<Machine> Machines => Set<Machine>();
    public DbSet<Patient> Patients => Set<Patient>();
    public DbSet<Appointment> Appointments => Set<Appointment>();
    public DbSet<Medicine> Medicines => Set<Medicine>();
    public DbSet<MedicineDispense> MedicineDispenses => Set<MedicineDispense>();
    public DbSet<StaffUser> StaffUsers => Set<StaffUser>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Department>()
            .HasMany(d => d.StaffRooms)
            .WithOne(r => r.Department)
            .HasForeignKey(r => r.DepartmentId);

        modelBuilder.Entity<Department>()
            .HasMany(d => d.Doctors)
            .WithOne(doc => doc.Department)
            .HasForeignKey(doc => doc.DepartmentId);

        modelBuilder.Entity<Department>()
            .HasMany(d => d.Machines)
            .WithOne(m => m.Department)
            .HasForeignKey(m => m.DepartmentId);

        modelBuilder.Entity<Appointment>()
            .HasOne(a => a.Doctor)
            .WithMany(d => d.Appointments)
            .HasForeignKey(a => a.DoctorId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Appointment>()
            .HasOne(a => a.Patient)
            .WithMany(p => p.Appointments)
            .HasForeignKey(a => a.PatientId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<StaffUser>()
            .HasIndex(u => u.Username)
            .IsUnique();

        // ---- Seed data so the API is demoable immediately after migrate ----
        modelBuilder.Entity<Department>().HasData(
            new Department { Id = 1, Name = "Cardiology", FloorLocation = "Block A · 2nd Floor", Is24x7 = true, ContactExtension = "2201", Description = "Heart & vascular care, ECG, angiography suite." },
            new Department { Id = 2, Name = "Orthopedics", FloorLocation = "Block B · 1st Floor", Is24x7 = false, ContactExtension = "2110", Description = "Fractures, joint replacement, sports injury clinic." },
            new Department { Id = 3, Name = "Pediatrics", FloorLocation = "Block A · Ground Floor", Is24x7 = true, ContactExtension = "2050", Description = "Newborn care, vaccinations, child wellness." },
            new Department { Id = 4, Name = "Emergency & Trauma", FloorLocation = "Block C · Ground Floor", Is24x7 = true, ContactExtension = "2000", Description = "24/7 walk-in emergency care and ambulance bay." },
            new Department { Id = 5, Name = "Radiology", FloorLocation = "Block B · Basement", Is24x7 = true, ContactExtension = "2077", Description = "CT, MRI, X-ray and ultrasound imaging." }
        );

        modelBuilder.Entity<Doctor>().HasData(
            new Doctor { Id = 1, Name = "Dr. Ananya Rao", Specialization = "Interventional Cardiologist", DepartmentId = 1, IsAvailableNow = true, Is24x7 = true, Shift = "24×7 Rotation", ExperienceYears = 12, Qualification = "MD, DM Cardiology" },
            new Doctor { Id = 2, Name = "Dr. Karthik Iyer", Specialization = "Orthopedic Surgeon", DepartmentId = 2, IsAvailableNow = false, Is24x7 = false, Shift = "9:00 AM – 5:00 PM", ExperienceYears = 9, Qualification = "MS Orthopedics" },
            new Doctor { Id = 3, Name = "Dr. Fathima Sheikh", Specialization = "Pediatrician", DepartmentId = 3, IsAvailableNow = true, Is24x7 = false, Shift = "8:00 AM – 8:00 PM", ExperienceYears = 7, Qualification = "MD Pediatrics" },
            new Doctor { Id = 4, Name = "Dr. Suresh Naidu", Specialization = "Emergency Medicine", DepartmentId = 4, IsAvailableNow = true, Is24x7 = true, Shift = "24×7 Rotation", ExperienceYears = 15, Qualification = "MD Emergency Medicine" }
        );

        // Seeded staff login: username "admin", password "admin123".
        // BCrypt.HashPassword runs once when you generate the migration
        // (`dotnet ef migrations add`), and the resulting hash is baked into
        // that migration file — change the password here before your first
        // migration if you don't want "admin123" as the default.
        modelBuilder.Entity<StaffUser>().HasData(
            new StaffUser
            {
                Id = 1,
                Username = "admin",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                Role = StaffRole.SuperAdmin
            }
        );
    }
}
