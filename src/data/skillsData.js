export const skillCategories = [
  {
    id: 'core-java',
    title: 'Core Java',
    subtitle: 'Foundational OOP & Modern Java 8+ Paradigms',
    accent: 'blue',
    badge: 'Backend Core',
    skills: [
      { name: 'OOP Concepts', tag: 'Architecture' },
      { name: 'Inheritance', tag: 'OOP Pillar' },
      { name: 'Polymorphism', tag: 'OOP Pillar' },
      { name: 'Abstraction', tag: 'OOP Pillar' },
      { name: 'Encapsulation', tag: 'OOP Pillar' },
      { name: 'Exception Handling', tag: 'Reliability' },
      { name: 'Collections Framework', tag: 'Data Structures' },
      { name: 'Multithreading', tag: 'Concurrency' },
      { name: 'File Handling', tag: 'Java I/O' },
      { name: 'Java 8 Features', tag: 'Modern Java' },
      { name: 'Stream API', tag: 'Functional Data' },
      { name: 'Lambda Expressions', tag: 'Functional' },
      { name: 'Functional Interfaces', tag: 'Functional' },
    ],
  },
  {
    id: 'advanced-java',
    title: 'Advanced Java',
    subtitle: 'Enterprise Web, ORM & Spring Ecosystem',
    accent: 'purple',
    badge: 'Enterprise Stack',
    skills: [
      { name: 'JDBC', tag: 'DB Connectivity' },
      { name: 'Servlets', tag: 'Web Container' },
      { name: 'JSP', tag: 'Server Views' },
      { name: 'Hibernate', tag: 'ORM' },
      { name: 'JPA', tag: 'Persistence API' },
      { name: 'Spring Framework', tag: 'DI / IoC' },
      { name: 'Spring Boot', tag: 'Rapid Backend' },
      { name: 'Spring MVC', tag: 'Web MVC' },
      { name: 'Spring Security', tag: 'Auth & Guard' },
      { name: 'REST APIs', tag: 'API Design' },
      { name: 'Microservices', tag: 'Distributed' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational Modeling & NoSQL Document Storage',
    accent: 'cyan',
    badge: 'Data Layer',
    skills: [
      { name: 'MySQL', tag: 'RDBMS' },
      { name: 'SQL', tag: 'Query Language' },
      { name: 'PostgreSQL', tag: 'RDBMS' },
      { name: 'MongoDB', tag: 'NoSQL' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive UI Engineering & Responsive Design',
    accent: 'blue',
    badge: 'Client Layer',
    skills: [
      { name: 'HTML5', tag: 'Semantic Markup' },
      { name: 'CSS3', tag: 'Modern Styling' },
      { name: 'JavaScript', tag: 'ES6+' },
      { name: 'React.js', tag: 'Component UI' },
      { name: 'Bootstrap', tag: 'UI Framework' },
      { name: 'Responsive Web Design', tag: 'Cross-Device' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version Control, IDEs, Build & API Testing',
    accent: 'purple',
    badge: 'Workflow',
    skills: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'VS Code', tag: 'Editor' },
      { name: 'IntelliJ IDEA', tag: 'Java IDE' },
      { name: 'Eclipse', tag: 'Java IDE' },
      { name: 'Postman', tag: 'API Testing' },
      { name: 'Maven', tag: 'Build Tool' },
    ],
  },
];

export const javaExpertisePillars = [
  {
    id: 'core-foundation',
    step: '01',
    title: 'Core Java & Java 8 Foundations',
    summary:
      'Writing clean, extensible domain models using OOP pillars (Inheritance, Polymorphism, Abstraction, Encapsulation), robust Exception Handling, Collections Framework, Multithreading, and Java I/O File Handling.',
    highlights: [
      'Stream API pipelines & Lambda Expressions for declarative data processing',
      'Functional Interfaces for clean callbacks and strategy patterns',
      'Thread-safe design and structured exception hierarchies',
    ],
    codeSnippet: `List<Transaction> highValue = transactions.stream()
    .filter(tx -> tx.getAmount().compareTo(limit) > 0)
    .sorted(Comparator.comparing(Transaction::getTimestamp).reversed())
    .toList();`,
    fileLabel: 'TransactionProcessor.java',
  },
  {
    id: 'persistence-web',
    step: '02',
    title: 'JDBC, Servlets, JSP & ORM (Hibernate / JPA)',
    summary:
      'Bridging Java applications with relational databases from low-level JDBC PreparedStatements and connection management up to declarative entity mapping with Hibernate and JPA.',
    highlights: [
      'Direct SQL execution & transaction control via JDBC',
      'Request/response lifecycle with Servlets & JSP server rendering',
      'Entity relationships, lazy/eager loading, and repositories via JPA & Hibernate',
    ],
    codeSnippet: `@Entity
@Table(name = "accounts")
public class BankAccount {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, unique = true)
    private String accountNumber;
}`,
    fileLabel: 'BankAccount.java',
  },
  {
    id: 'spring-microservices',
    step: '03',
    title: 'Spring Boot, Security, REST APIs & Microservices',
    summary:
      'Architecting modular backend services with Spring Framework IoC, Spring Boot auto-configuration, Spring MVC controllers, Spring Security protection, and service-oriented REST APIs.',
    highlights: [
      'Layered Controller -> Service -> Repository architecture',
      'RESTful endpoints with validation, DTO mapping, and global exception handling',
      'Authentication & role-based route protection using Spring Security',
    ],
    codeSnippet: `@RestController
@RequestMapping("/api/v1/accounts")
public class AccountController {
    @GetMapping("/{id}/balance")
    public ResponseEntity<BalanceDto> getBalance(@PathVariable Long id) {
        return ResponseEntity.ok(accountService.fetchBalance(id));
    }
}`,
    fileLabel: 'AccountController.java',
  },
];
