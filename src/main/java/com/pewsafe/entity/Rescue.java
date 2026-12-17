package com.pawsafe.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "rescues")
public class Rescue {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String location;
    private String animalType;
    private String urgency;
    private String volunteer;
    private String status;
    @Column(length = 1000)
    private String notes;
    private LocalDate date;
    private String reportedBy;
    private String contactNumber;
    private Double gpsLat;
    private Double gpsLng;
    private Boolean liveSharing;
    private String source;

    public Rescue() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getAnimalType() { return animalType; }
    public void setAnimalType(String animalType) { this.animalType = animalType; }
    public String getUrgency() { return urgency; }
    public void setUrgency(String urgency) { this.urgency = urgency; }
    public String getVolunteer() { return volunteer; }
    public void setVolunteer(String volunteer) { this.volunteer = volunteer; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public String getReportedBy() { return reportedBy; }
    public void setReportedBy(String reportedBy) { this.reportedBy = reportedBy; }
    public String getContactNumber() { return contactNumber; }
    public void setContactNumber(String contactNumber) { this.contactNumber = contactNumber; }
    public Double getGpsLat() { return gpsLat; }
    public void setGpsLat(Double gpsLat) { this.gpsLat = gpsLat; }
    public Double getGpsLng() { return gpsLng; }
    public void setGpsLng(Double gpsLng) { this.gpsLng = gpsLng; }
    public Boolean getLiveSharing() { return liveSharing; }
    public void setLiveSharing(Boolean liveSharing) { this.liveSharing = liveSharing; }
    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }
}
