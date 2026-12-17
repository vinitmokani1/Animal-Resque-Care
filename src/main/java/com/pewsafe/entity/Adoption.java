package com.pawsafe.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "adoptions")
public class Adoption {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String applicant;
    @Column(nullable = false)
    private String animal;
    private String contact;
    private String status;
    private String address;
    @Column(length = 1000)
    private String notes;

    public Adoption() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getApplicant() { return applicant; }
    public void setApplicant(String applicant) { this.applicant = applicant; }
    public String getAnimal() { return animal; }
    public void setAnimal(String animal) { this.animal = animal; }
    public String getContact() { return contact; }
    public void setContact(String contact) { this.contact = contact; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
